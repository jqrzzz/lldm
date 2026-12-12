// Server-only companion to the enrolled-video worker. An uploads playlist is
// only a source of candidate IDs. Every event must pass the public video check.
import { checkYouTube, retryDeadline, youtubeState } from './youtube.mjs'

const channelId = /^UC[\w-]{22}$/
const houston = { slug: 'us-tx-houston-central', id: 'UC0pWIUTOqVky7m32bOYkwgQ' }
const central = { publisher: 'La Luz del Mundo', handle: 'IglesiaLaLuzdelMundo' }

function channels(extra) {
  const sources = [central, houston]
  if (!extra) return sources
  let mapping
  try { mapping = JSON.parse(extra) } catch { return sources }
  if (!mapping || Array.isArray(mapping) || typeof mapping !== 'object') return sources
  const entries = Object.entries(mapping)
  // Keep the whole poll to one videos.list batch (4 sources × 10 candidates).
  if (entries.length > 2) return sources
  for (const [slug, id] of entries) {
    if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && typeof id === 'string' && channelId.test(id) &&
        !sources.some(source => source.id === id || source.slug === slug)) sources.push({ slug, id })
  }
  return sources
}

async function recentUploads(source, query, now) {
  if (!source.uploads || now() >= source.resolveAgain) {
    const matches = await query('channels', {
      ...(source.handle ? { forHandle: source.handle } : { id: source.id }),
      part: 'contentDetails', fields: 'items(id,contentDetails(relatedPlaylists(uploads)))',
    })
    const channel = matches[0]
    const uploads = channel?.contentDetails?.relatedPlaylists?.uploads
    if (matches.length !== 1 || typeof channel?.id !== 'string' || !channelId.test(channel.id) ||
        (source.id && channel.id !== source.id) || typeof uploads !== 'string' || !uploads) return []
    source.id = channel.id
    source.uploads = uploads
    source.resolveAgain = now() + 6 * 3_600_000
  }
  const entries = await query('playlistItems', {
    playlistId: source.uploads, part: 'contentDetails', fields: 'items(contentDetails(videoId))', maxResults: '10',
  })
  return entries.slice(0, 10).map(item => item?.contentDetails?.videoId)
    .filter(id => typeof id === 'string' && /^[\w-]{11}$/.test(id))
    .map(id => ({ id, source }))
}

function monitor(key, extra, request, now) {
  const sources = channels(extra).map(source => ({ ...source }))
  let nextPoll = 0
  let result
  async function poll() {
    const signal = AbortSignal.timeout(4500)
    const api = (url, options) => request(url, { ...options, cache: 'no-store', redirect: 'error', signal })
    const query = async (endpoint, params) => {
      const url = new URL(`https://www.googleapis.com/youtube/v3/${endpoint}`)
      url.search = new URLSearchParams(params)
      const reply = await api(url, { headers: { 'X-Goog-Api-Key': key } })
      if (!reply.ok) throw Object.assign(new Error('YouTube API unavailable'), {
        status: reply.status, retryAfter: reply.headers.get('retry-after'),
      })
      const data = await reply.json()
      if (!Array.isArray(data?.items)) throw new Error('Invalid YouTube response')
      return data.items
    }
    let rateLimited = false
    const batches = await Promise.all(sources.map(async source => {
      if (source.retryAt > now()) return []
      try {
        return await recentUploads(source, query, now)
      } catch (error) {
        source.retryAt = retryDeadline(error.status, error.retryAfter, now()).getTime()
        if (error.status === 429 || error.status === 403) {
          rateLimited = true
          nextPoll = Math.max(nextPoll, source.retryAt)
        }
        return []
      }
    }))
    const candidates = batches.flat()
    const ids = [...new Set(candidates.map(item => item.id))]
    if (!ids.length || rateLimited) return []
    const response = await checkYouTube(ids, key, api)
    if (response.error) {
      nextPoll = retryDeadline(response.status, response.retryAfter, now()).getTime()
      return []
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
    return events
  }
  return () => {
    if (now() >= nextPoll) {
      nextPoll = now() + 60_000
      // Concurrent page and notification requests share one promise. Replace
      // the previous observation even when this request failed.
      result = poll().catch(() => [])
    }
    return result
  }
}

function attach(links, link) {
  if (links.some(item => item.url === link.url && item.state === 'ended')) return links
  return [link, ...links.filter(item => item.url !== link.url)]
}

export function createYouTubeDiscovery({ request = fetch, now = Date.now } = {}) {
  let key, extra, read
  return async function discoverYouTube(directory, env = process.env) {
    if (directory.unavailable || !env.LIVE_YOUTUBE_API_KEY) return directory
    if (key !== env.LIVE_YOUTUBE_API_KEY || extra !== env.LIVE_YOUTUBE_CHANNELS) {
      key = env.LIVE_YOUTUBE_API_KEY
      extra = env.LIVE_YOUTUBE_CHANNELS
      read = monitor(key, extra, request, now)
    }
    const events = await read()
    let { churches, broadcasts } = directory
    for (const { slug, link } of events) {
      if (Date.parse(link.live_until) <= now()) continue
      if (!slug) broadcasts = attach(broadcasts, link)
      else churches = churches.map(church => church.slug === slug
        ? { ...church, destinations: attach(church.destinations ?? [], link) } : church)
    }
    return { ...directory, configured: true, churches, broadcasts }
  }
}

export const discoverYouTube = createYouTubeDiscovery()
