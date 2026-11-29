const viewingKinds = new Set(['channel', 'broadcast_page', 'watch', 'join'])
const viewingPriority = { watch: 0, join: 0, broadcast_page: 1, channel: 2 }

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

export function rankedWatchLinks(destinations, now) {
  return watchLinks(destinations).sort((first, second) =>
    Number(liveNow(second, now)) - Number(liveNow(first, now)) ||
    viewingPriority[first.kind] - viewingPriority[second.kind])
}

export function searchKey(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es')
}
