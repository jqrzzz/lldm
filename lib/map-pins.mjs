import Supercluster from 'supercluster'
import { hasMapPoint, isChurchLive } from './viewer.mjs'

export const maxZoom = 17
const countryNames = new Intl.DisplayNames(['es'], { type: 'region' })

export function mapPoints(churches) {
  // Changes in live-first sorting should not move the camera or change the cluster geometry.
  return churches.filter(hasMapPoint).sort((a, b) => a.longitude - b.longitude || a.latitude - b.latitude || a.slug.localeCompare(b.slug))
}

export function clusterIndex(points) {
  return new Supercluster({ radius: 64, maxZoom, extent: 256 }).load(points.map(point => ({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [point.longitude, point.latitude] },
    properties: { slug: point.slug },
  })))
}

export function visiblePins(index, bounds, zoom) {
  return index.getClusters(bounds, Math.floor(zoom)).map(({ geometry, properties }) => {
    const [lng, lat] = geometry.coordinates
    if (!properties.cluster) return { lat, lng, id: properties.slug, slugs: [properties.slug] }
    const id = properties.cluster_id
    return {
      lat, lng, id: 'group:' + id,
      slugs: index.getLeaves(id, Infinity).map(leaf => leaf.properties.slug),
      zoom: index.getClusterExpansionZoom(id),
    }
  })
}

// Large clusters can shift their centres when they absorb smaller ones.
// Join touching buttons at this zoom, without hiding either group’s live count.
export function separatePins(pins, zoom, project) {
  const result = []
  for (const pin of pins) {
    const point = project(pin)
    const touching = result.find(other => project(other).distanceTo(point) < 52)
    if (touching) {
      const weight = pin.slugs.length / (pin.slugs.length + touching.slugs.length)
      touching.lat += (pin.lat - touching.lat) * weight
      touching.lng += (pin.lng - touching.lng) * weight
      touching.id += ':' + pin.id
      touching.zoom = Math.floor(zoom) + 1
      touching.slugs = touching.slugs.concat(pin.slugs)
    } else result.push({ ...pin })
  }
  return result
}

function placeName(entries) {
  const first = entries[0]
  if (entries.length === 1) return first.name
  if (first.locality && entries.every(item => item.locality === first.locality && item.region === first.region)) return first.locality
  if (first.region && entries.every(item => item.region === first.region)) return first.region.split(',')[0]
  if (first.country_code && entries.every(item => item.country_code === first.country_code)) return countryNames.of(first.country_code)
  return ''
}

// A cluster keeps only slugs, so a refresh or local expiry immediately updates
// both the map glow and an already open church picker.
export function pinStatus(pin, churchesBySlug, now, demo) {
  const entries = pin.slugs.map(slug => churchesBySlug.get(slug)).filter(Boolean)
  const live = entries.filter(item => isChurchLive(item, now, demo))
  return { entries, live, place: entries.length ? placeName(entries) : '' }
}
