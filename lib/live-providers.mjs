// Server only, imported by directory.mjs. Credentials and provider responses
// must never enter the public directory, its logs or the notification payload.
import { Buffer } from 'node:buffer'

const interval = 60_000
const freshness = 135_000
const maxSources = 12
const zoomPublicUrl = /^https:\/\/(?:[a-z0-9-]+\.)?zoom\.us\/j\/([1-9]\d{8,10})$/
const facebookId = value => typeof value === 'string' && /^[1-9]\d{0,23}$/.test(value)
const hasValue = value => typeof value === 'string' && value.length > 0 && !/\s/.test(value)

function sourcesFrom(raw) {
  if (!raw) return []
  let entries
  try { entries = JSON.parse(raw) } catch { return [] }
  if (!Array.isArray(entries) || entries.length > maxSources) return []
  const approved = entries.filter(entry => {
    if (entry?.publicApproved !== true || !hasValue(entry.slug)) return false
    if (entry.provider === 'facebook') return facebookId(entry.pageId) && hasValue(entry.pageToken)
    return entry.provider === 'zoom' && hasValue(entry.joinUrl) && zoomPublicUrl.test(entry.joinUrl) &&
      [entry.accountId, entry.clientId, entry.clientSecret, entry.hostId].every(hasValue)
  })
  // A Page or meeting mapped to two churches cannot establish either location.
  const identities = approved.map(entry => entry.provider === 'facebook'
    ? `fb-${entry.pageId}`
    : `zoom-${zoomPublicUrl.exec(entry.joinUrl)[1]}`)
  return approved.filter((_, i) => identities.indexOf(identities[i]) === identities.lastIndexOf(identities[i]))
}

async function facebookLive(source, api, now) {
  const url = new URL(`https://graph.facebook.com/v24.0/${source.pageId}/live_videos`)
  url.search = new URLSearchParams({
    source: 'owner',
    broadcast_status: '["LIVE"]',
    fields: 'status,from{id},broadcast_start_time,permalink_url,targeting,video{id,published,privacy}',
  })
  const result = await api(url, { headers: { Authorization: `Bearer ${source.pageToken}` } })
  // LIVE filters the edge. LIVE_NOW is the independently checked response status.
  for (const event of result.data) {
    const video = event?.video
    const started = Date.parse(event?.broadcast_start_time)
    if (event?.status !== 'LIVE_NOW' || event.from?.id !== source.pageId ||
        !Number.isFinite(started) || started > now() ||
        !facebookId(video?.id) || video.published !== true || video.privacy?.value !== 'EVERYONE' ||
        (event.targeting != null && Object.keys(event.targeting).length > 0)) continue
    const match = typeof event.permalink_url === 'string' &&
      /^(?:https:\/\/(?:www\.)?facebook\.com)?\/[a-zA-Z0-9.]+\/videos\/(\d+)\/?$/.exec(event.permalink_url)
    if (!match || match[1] !== video.id) continue
    return {
      id: `facebook-live-${video.id}`, provider: 'facebook', kind: 'watch',
      url: `https://www.facebook.com/${source.pageId}/videos/${video.id}/`,
    }
  }
}

async function zoomLive(source, api, now, state) {
  if (!state.token || state.tokenUntil <= now()) {
    const authorization = Buffer.from(`${source.clientId}:${source.clientSecret}`).toString('base64')
    const token = await api('https://zoom.us/oauth/token', {
      method: 'POST',
      headers: { Authorization: `Basic ${authorization}` },
      body: new URLSearchParams({ grant_type: 'account_credentials', account_id: source.accountId }),
    })
    if (!hasValue(token.access_token) || !(token.expires_in > 0)) return
    state.token = token.access_token
    state.tokenUntil = now() + (Math.min(3600, token.expires_in) - 60) * 1000
  }
  const id = zoomPublicUrl.exec(source.joinUrl)[1]
  const meeting = await api(`https://api.zoom.us/v2/meetings/${id}`, {
    headers: { Authorization: `Bearer ${state.token}` },
  })
  if (String(meeting.id) !== id || meeting.host_id !== source.hostId || meeting.status !== 'started' ||
      meeting.settings?.private_meeting !== false || meeting.settings.use_pmi === true) return
  // Never use Zoom's returned join_url, start_url, password or participant details.
  return { id: `zoom-live-${id}`, provider: 'zoom', kind: 'join', url: source.joinUrl }
}

function monitor(source, request, now) {
  const state = { nextCheck: 0 }
  async function check() {
    const signal = AbortSignal.timeout(4000)
    const api = async (url, options) => {
      const reply = await request(url, { ...options, cache: 'no-store', redirect: 'error', signal })
      if (!reply.ok) {
        const retry = reply.headers.get('retry-after')
        const deadline = /^\d+$/.test(retry) ? now() + Number(retry) * 1000 : Date.parse(retry)
        const cooldown = [403, 429].includes(reply.status) ? 600_000 : 120_000
        state.nextCheck = Math.max(now() + cooldown, Number.isFinite(deadline) ? deadline : 0)
        if (reply.status === 401) state.token = null
        throw new Error('Provider unavailable')
      }
      return reply.json()
    }
    const link = source.provider === 'zoom'
      ? await zoomLive(source, api, now, state)
      : await facebookLive(source, api, now)
    return link && { ...link, state: 'live', live_until: new Date(now() + freshness).toISOString() }
  }

  return {
    slug: source.slug,
    async read() {
      if (now() >= state.nextCheck) {
        state.nextCheck = now() + interval
        // Share one in-flight request and cache only its safe projection. A
        // failed check replaces the previous positive result immediately.
        state.result = check().catch(() => undefined)
      }
      return state.result
    },
  }
}

// Cache is bounded per server instance. Replacing the server configuration
// immediately drops prior observations, tokens and cooldowns.
export function createDirectoryMonitor({ request = fetch, now = Date.now } = {}) {
  let configuration
  let monitors = []
  return async function augmentDirectory(directory, raw = process.env.LIVE_PROVIDERS) {
    if (configuration !== raw) {
      configuration = raw
      monitors = sourcesFrom(raw).map(source => monitor(source, request, now))
    }
    if (!monitors.length || directory.unavailable) return directory
    const bySlug = new Map(directory.churches.map(church => [church.slug, church]))
    const active = monitors.filter(target => bySlug.has(target.slug))
    if (!active.length) return directory
    const results = await Promise.all(active.map(target => target.read()))
    results.forEach((link, index) => {
      if (!link || Date.parse(link.live_until) <= now()) return
      const church = bySlug.get(active[index].slug)
      const destinations = church.destinations ?? []
      if (destinations.some(item => item.url === link.url && item.state === 'ended')) return
      bySlug.set(church.slug, {
        ...church,
        destinations: [link, ...destinations.filter(item => item.url !== link.url)],
      })
    })
    return { ...directory, configured: true, churches: [...bySlug.values()] }
  }
}

export const augmentDirectory = createDirectoryMonitor()
