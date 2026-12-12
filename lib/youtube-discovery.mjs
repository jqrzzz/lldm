// Server-only companion to the enrolled-video worker. Both discovery methods
// provide candidate IDs only. Every event must pass a fresh public video check.
import { unstable_cache } from 'next/cache.js'
import { checkYouTube, retryDeadline, youtubeState } from './youtube.mjs'

const channelId = /^UC[\w-]{22}$/
const isVideoId = id => typeof id === 'string' && /^[\w-]{11}$/.test(id)
const houston = { slug: 'us-tx-houston-central', timeZone: 'America/Chicago', id: 'UC0pWIUTOqVky7m32bOYkwgQ' }
const central = { publisher: 'La Luz del Mundo', timeZone: 'America/Mexico_City', handle: 'IglesiaLaLuzdelMundo' }

function channels(extra) {
  const sources = [central, houston]
  if (!extra) return sources
  let mapping
  try { mapping = JSON.parse(extra) } catch { return sources }
  if (!mapping || Array.isArray(mapping) || typeof mapping !== 'object') return sources
  const entries = Object.entries(mapping)
  // Keep the whole poll to one videos.list batch (4 sources × 12 candidates).
  if (entries.length > 2) return sources
  for (const [slug, id] of entries) {
    if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && typeof id === 'string' && channelId.test(id) &&
        !sources.some(source => source.id === id || source.slug === slug)) sources.push({ slug, id })
  }
  return sources
}

function localClock(timeZone) {
  if (!timeZone) return
  try {
    return new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  } catch { return undefined }
}

// Use the church's local Sunday, including daylight saving changes. Anchor
// each cache key to a time window so a late request cannot consume extra slots.
function sundaySlot(clock, time, minutes) {
  if (!clock) return
  const parts = Object.fromEntries(clock.formatToParts(time).map(part => [part.type, part.value]))
  if (parts.weekday !== 'Sun') return
  const minute = Number(parts.hour) * 60 + Number(parts.minute)
  const start = minute < 12 * 60 ? 9 * 60 : 16 * 60 + 30
  if (minute < start || minute >= 18 * 60 + 30) return
  return Math.floor(time / 60_000) - (minute - start) % minutes
}

// An empty array means the check succeeded with no candidates. A null result
// signals incomplete coverage while other sources can still be verified.
async function sundayCandidates(source, query, now, minutes, cacheSearch) {
  const time = now()
  const slot = sundaySlot(source.clock, time, minutes)
  const channelId = source.id
  if (source.search?.retryAt > time) return null
  if (slot !== undefined && (source.search?.slot !== slot || source.search.channelId !== channelId)) {
    source.search = await cacheSearch({ channelId, slot, minutes }, async () => {
      try {
        const items = await query('search', {
          part: 'snippet', channelId, type: 'video', eventType: 'live',
          fields: 'items(id(videoId),snippet(channelId))', maxResults: '2',
        })
        const ids = items.filter(item => item?.snippet?.channelId === channelId)
          .map(item => item.id?.videoId).filter(isVideoId).slice(0, 2)
        return { channelId, slot, ids }
      } catch (error) {
        // search.list has its own quota. Cache failures for this slot too
        // without suppressing valid candidates from the uploads playlist.
        return { channelId, slot, ids: [], retryAt: retryDeadline(error.status, error.retryAfter, now()).getTime() }
      }
    })
  }
  // Keep checking the last IDs for a service that runs past the window.
  // The ID is only a hint. No search response carries a live status forward.
  const found = source.search
  if (!found && slot === undefined) return []
  if (found?.channelId !== channelId || !Number.isInteger(found.slot) || !Array.isArray(found.ids)) return null
  if (slot !== undefined && (found.slot !== slot || found.retryAt)) return null
  const age = Math.floor(time / 60_000) - found.slot
  if (age < 0 || age >= 60) return []
  return found.ids.filter(isVideoId).slice(0, 2)
}

async function playlistCandidates(source, query, now) {
  if (source.playlistRetryAt > now()) return null
  try {
    const entries = await query('playlistItems', {
      playlistId: source.uploads, part: 'contentDetails', fields: 'items(contentDetails(videoId))', maxResults: '10',
    })
    return entries.slice(0, 10).map(item => item?.contentDetails?.videoId).filter(isVideoId)
  } catch (error) {
    source.playlistRetryAt = retryDeadline(error?.status, error?.retryAfter, now()).getTime()
    return null
  }
}

async function candidatesFor(source, query, now, minutes, cacheSearch) {
  if (source.retryAt > now()) return null
  if (!source.uploads || now() >= source.resolveAgain) {
    const matches = await query('channels', {
      ...(source.handle ? { forHandle: source.handle } : { id: source.id }),
      part: 'contentDetails', fields: 'items(id,contentDetails(relatedPlaylists(uploads)))',
    })
    const channel = matches[0]
    const uploads = channel?.contentDetails?.relatedPlaylists?.uploads
    if (matches.length !== 1 || typeof channel?.id !== 'string' || !channelId.test(channel.id) ||
        (source.id && channel.id !== source.id) || typeof uploads !== 'string' || !uploads) {
      throw new Error('Channel identity or uploads playlist unavailable')
    }
    source.id = channel.id
    source.uploads = uploads
    source.resolveAgain = now() + 6 * 3_600_000
  }
  const [uploadIds, liveIds] = await Promise.all([
    playlistCandidates(source, query, now),
    sundayCandidates(source, query, now, minutes, cacheSearch).catch(() => null),
  ])
  return {
    incomplete: uploadIds === null || liveIds === null,
    candidates: [...new Set([...(uploadIds ?? []), ...(liveIds ?? [])])].map(id => ({ id, source })),
  }
}

function monitor(key, extra, request, now, cacheSearch, directory) {
  const zones = new Map(directory.churches.map(church => [church.slug, church.time_zone]))
  const sources = channels(extra).filter(source => !source.slug || zones.has(source.slug))
    .map(source => ({ ...source, clock: localClock(zones.get(source.slug) ?? source.timeZone) }))
  const minutes = sources.length <= 2 ? 10 : 20
  let nextPoll = 0
  let result
  async function poll() {
    // Reserve a separate deadline for verifying healthy sources even when a
    // slower channel times out during discovery.
    const signal = AbortSignal.timeout(3000)
    const query = async (endpoint, params) => {
      const url = new URL(`https://www.googleapis.com/youtube/v3/${endpoint}`)
      url.search = new URLSearchParams(params)
      // Only cache channel and playlist metadata across Next.js requests.
      // Search uses the local-time slot below. videos.list always bypasses cache.
      const reply = await request(url, {
        headers: { 'X-Goog-Api-Key': key }, redirect: 'error',
        signal: endpoint === 'search' ? AbortSignal.any([signal, AbortSignal.timeout(2000)]) : signal,
        ...(endpoint === 'search' ? { cache: 'no-store' } : { next: { revalidate: endpoint === 'channels' ? 21600 : 60 } }),
      })
      if (!reply.ok) throw Object.assign(new Error('YouTube API unavailable'), {
        status: reply.status, retryAfter: reply.headers.get('retry-after'),
      })
      const data = await reply.json()
      if (!Array.isArray(data?.items)) throw new Error('Invalid YouTube response')
      return data.items
    }
    const batches = await Promise.all(sources.map(async source => {
      try {
        return await candidatesFor(source, query, now, minutes, cacheSearch)
      } catch (error) {
        source.retryAt = retryDeadline(error?.status, error?.retryAfter, now()).getTime()
        return null
      }
    }))
    const youTubeError = batches.some(batch => !batch || batch.incomplete)
    const candidates = batches.flatMap(batch => batch?.candidates ?? [])
    const ids = [...new Set(candidates.map(item => item.id))]
    if (!ids.length) {
      const retries = sources.flatMap(source => [source.retryAt, source.playlistRetryAt, source.search?.retryAt])
      nextPoll = Math.min(nextPoll, ...retries.filter(at => at > now()))
      return { events: [], youTubeError }
    }
    const response = await checkYouTube(ids, key, (url, options) => request(url, {
      ...options, cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(2000),
    }))
    if (response.error) {
      nextPoll = retryDeadline(response.status, response.retryAfter, now()).getTime()
      return { events: [], youTubeError: true }
    }
    const checked = now()
    const events = []
    for (const { id, source } of candidates) {
      const video = response.videos.get(id)
      if (youtubeState(video, { video_id: id, channel_id: source.id }, checked) !== 'live' ||
          typeof video.liveStreamingDetails.actualStartTime !== 'string' ||
          video.liveStreamingDetails.actualEndTime != null ||
          events.some(event => event.link.id === `youtube-live-${id}`)) continue
      events.push({
        slug: source.slug,
        link: {
          id: `youtube-live-${id}`, provider: 'youtube', kind: 'watch',
          ...(source.publisher ? { publisher: source.publisher } : {}),
          url: `https://www.youtube.com/watch?v=${id}`, state: 'live',
          live_until: new Date(checked + 135_000).toISOString(),
        },
      })
    }
    return { events, youTubeError }
  }
  return () => {
    if (now() >= nextPoll) {
      nextPoll = now() + 60_000
      // Concurrent page and notification requests share one promise. Replace
      // the previous observation even when this request failed.
      result = poll().catch(() => ({ events: [], youTubeError: true }))
    }
    return result
  }
}

function attach(links, link) {
  if (links.some(item => item.url === link.url && item.state === 'ended')) return links
  return [link, ...links.filter(item => item.url !== link.url)]
}

export function createYouTubeDiscovery({
  request = (...args) => fetch(...args), now = Date.now, cacheSearch = (_, read) => read(),
} = {}) {
  let key, extra, read
  return async function discoverYouTube(directory, env = process.env) {
    if (directory.unavailable || !env.LIVE_YOUTUBE_API_KEY) return directory
    if (key !== env.LIVE_YOUTUBE_API_KEY || extra !== env.LIVE_YOUTUBE_CHANNELS) {
      key = env.LIVE_YOUTUBE_API_KEY
      extra = env.LIVE_YOUTUBE_CHANNELS
      read = monitor(key, extra, request, now, cacheSearch, directory)
    }
    const { events, youTubeError } = await read()
    let { churches, broadcasts } = directory
    for (const { slug, link } of events) {
      if (Date.parse(link.live_until) <= now()) continue
      if (!slug) broadcasts = attach(broadcasts, link)
      else churches = churches.map(church => church.slug === slug
        ? { ...church, destinations: attach(church.destinations ?? [], link) } : church)
    }
    return { ...directory, configured: true, youTubeError, churches, broadcasts }
  }
}

export const discoverYouTube = createYouTubeDiscovery({
  // The Next.js Data Cache shares candidate IDs, including empty results,
  // between page and alert workers. Never pass a credential into a cache key.
  cacheSearch: ({ channelId, slot, minutes }, read) => unstable_cache(
    read, ['youtube-live-search-v1', channelId, String(slot)], { revalidate: minutes * 60 },
  )(),
})
