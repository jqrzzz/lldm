import { liveNow, watchLinks } from './viewer.mjs'

// The directory already verifies the source. Project only public viewer fields,
// excluding research records, raw API metadata and credential-bearing URLs.
function publicLink(link) {
  if (typeof link.id !== 'string' || !['facebook', 'youtube', 'zoom', 'website'].includes(link.provider)) return false
  if (typeof link.url !== 'string' || typeof link.live_until !== 'string') return false
  let url
  try { url = new URL(link.url) } catch { return false }
  if (url.protocol !== 'https:' || url.username || url.password || url.hash) return false
  if (link.provider === 'zoom' || link.kind === 'join') {
    return link.provider === 'zoom' && link.kind === 'join' &&
      /^https:\/\/(?:[a-z0-9-]+\.)?(?:zoom\.us|zoomgov\.com)\/j\/\d{9,11}\/?$/.test(link.url)
  }
  for (const key of url.searchParams.keys()) {
    if (/^(?:pwd|passcode|password|token|access_token|signature|zak|key|secret)$/i.test(key)) return false
  }
  return true
}

function project(links, now, central = false) {
  return watchLinks(links).filter(link => liveNow(link, now) && publicLink(link) &&
    (!central || typeof link.publisher === 'string')).map(link => ({
    id: link.id, kind: link.kind, provider: link.provider, url: link.url,
    state: 'live', live_until: link.live_until,
    ...(central ? { publisher: link.publisher } : {}),
    ...(link.confirmation === 'host' ? { confirmation: 'host' } : {}),
  }))
}

export function liveCheckFailed(directory) {
  return Boolean(directory.unavailable || directory.confirmationError || directory.youTubeError)
}

export function liveSnapshot(directory, now = Date.now()) {
  const configured = Boolean(directory.configured)
  const confirmations = Boolean(directory.confirmations)
  const error = liveCheckFailed(directory)
  const churches = []
  for (const church of directory.churches) {
    if (church.demoLive || !church.destinations?.length || typeof church.slug !== 'string') continue
    const destinations = project(church.destinations, now)
    if (destinations.length) churches.push({ slug: church.slug, destinations })
  }
  return {
    checkedAt: (configured || confirmations) && !error ? now : null,
    configured, confirmations, error, churches, broadcasts: project(directory.broadcasts, now, true),
  }
}

export function nextExpiry(directory) {
  let next = Infinity
  function check(link) {
    if (link.state === 'live') next = Math.min(next, Date.parse(link.live_until) || 0)
  }
  for (const church of directory.churches) church.destinations?.forEach(check)
  directory.broadcasts.forEach(check)
  return next
}

function combine(original, incoming, now) {
  if (!incoming?.length && !original?.some(link => link.state === 'live')) return original
  // An expired live video or meeting must disappear entirely. Permanent channel
  // pages keep their ordinary shortcut once their live status ends.
  const regular = (original ?? []).flatMap(link => {
    if (link.state !== 'live') return [link]
    if (link.kind !== 'channel' && link.kind !== 'broadcast_page') return []
    return [{ ...link, state: 'unknown', live_until: null }]
  })
  const matches = (a, b) => a.id === b.id || a.url === b.url
  const active = (incoming ?? []).filter(link => liveNow(link, now) &&
    !regular.some(item => item.state === 'ended' && matches(link, item)))
  return [...active, ...regular.filter(item => !active.some(link => matches(link, item)))]
}

// Always start from the full server render. An empty response revokes older
// confirmations immediately, and a temporary override never erases a channel.
export function mergeLiveSnapshot(initial, snapshot, now = Date.now()) {
  const live = snapshot ?? liveSnapshot(initial, now)
  const bySlug = new Map(live.churches.map(church => [church.slug, church.destinations]))
  const broadcasts = combine(initial.broadcasts, live.broadcasts, now)
  let changed = broadcasts !== initial.broadcasts
  const churches = initial.churches.map(church => {
    const destinations = combine(church.destinations, bySlug.get(church.slug), now)
    if (destinations === church.destinations) return church
    changed = true
    return { ...church, destinations }
  })
  if (!changed && live.configured === Boolean(initial.configured) &&
      live.confirmations === Boolean(initial.confirmations)) return initial
  return { ...initial, configured: live.configured, confirmations: live.confirmations, churches, broadcasts }
}
