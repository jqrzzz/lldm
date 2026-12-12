const viewingKinds = new Set(['channel', 'broadcast_page', 'watch', 'join'])
const viewingPriority = { watch: 0, join: 0, broadcast_page: 1, channel: 2 }
const tabParams = { map: 'mapa', streams: 'ver', schedule: 'horarios' }

export function viewerRoute(params) {
  const demo = params.get('demo') === '1'
  const slug = params.get('iglesia')
  if (slug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return { view: 'detail', slug, demo }
  const view = Object.keys(tabParams).find(key => tabParams[key] === params.get('vista')) ?? 'home'
  return { view, slug: null, demo }
}

export function viewerHref(current, { view, slug, demo }) {
  const url = new URL(current)
  for (const key of ['iglesia', 'vista', 'demo']) url.searchParams.delete(key)
  if (view === 'detail') url.searchParams.set('iglesia', slug)
  if (Object.hasOwn(tabParams, view)) url.searchParams.set('vista', tabParams[view])
  if (demo) url.searchParams.set('demo', '1')
  return `${url.pathname}${url.search}${url.hash}`
}

export function hasMapPoint({ latitude, longitude }) {
  return Number.isFinite(latitude) && Math.abs(latitude) <= 90 &&
    Number.isFinite(longitude) && Math.abs(longitude) <= 180
}

export function watchLinks(destinations = []) {
  return destinations.filter(destination => viewingKinds.has(destination.kind))
}

export function liveNow(destination, now = Date.now()) {
  return now !== null && destination.state === 'live' && Date.parse(destination.live_until) > now
}

function watchRank(destination, now) {
  if (liveNow(destination, now)) return -1
  const priority = viewingPriority[destination.kind]
  const past = destination.state === 'ended' || (priority === 0 && destination.state === 'live')
  return past ? 3 + priority : priority
}

export function rankedWatchLinks(destinations, now) {
  return watchLinks(destinations).sort((first, second) => watchRank(first, now) - watchRank(second, now))
}

export function searchKey(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es')
}

export function isChurchLive(church, now, demo = false) {
  return demo ? Boolean(church.demoLive) : watchLinks(church.destinations).some(link => liveNow(link, now))
}

// Location is requested only on a tap and kept in memory, never sent with a query.
export function distanceKm(origin, church) {
  if (!hasMapPoint(origin) || !hasMapPoint(church)) return Infinity
  const radians = Math.PI / 180
  const halfLat = (church.latitude - origin.latitude) * radians / 2
  const halfLon = (church.longitude - origin.longitude) * radians / 2
  const a = Math.sin(halfLat) ** 2 + Math.cos(origin.latitude * radians) *
    Math.cos(church.latitude * radians) * Math.sin(halfLon) ** 2
  return 12742 * Math.asin(Math.sqrt(Math.min(a, 1)))
}
