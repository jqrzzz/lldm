import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { pilotDirectory } from '../lib/pilot-directory.mjs'
import {
  mexicoRegistryLegalNameCongregations,
  mexicoRegistryLocalityCongregations,
  mexicoRegistryNameVariantCongregations,
  mexicoRegistryPairedLegalNameCongregations,
  mexicoRegistryStreetCongregations,
} from '../lib/directory-data/mexico-registry-localities.mjs'

const ledger = JSON.parse(await readFile(new URL('../research/pilot-evidence.json', import.meta.url)))
const slugs = new Set()
for (const item of ledger.congregations) {
  assert.ok(!slugs.has(item.slug), `Duplicate candidate: ${item.slug}`)
  slugs.add(item.slug)
  assert.equal(item.review_state, 'candidate')
  assert.equal(item.verified_at, null)
  assert.equal(item.live_status, 'unknown')
  assert.deepEqual(item.verified_schedules, [])
  assert.deepEqual(item.verified_public_destinations, [])
  const point = item.location_candidate
  assert.equal(point.verified_at, null)
  assert.equal(point.latitude === null, point.longitude === null)
  assert.equal(point.latitude === null, point.coordinate_precision === null)
  if (point.latitude !== null) {
    assert.ok(Math.abs(point.latitude) <= 90 && Math.abs(point.longitude) <= 180)
  }
  new Intl.DateTimeFormat('es', { timeZone: item.time_zone_candidate })
  for (const source of [point.source, item.time_zone_reference, ...item.destination_leads ?? []]) {
    assert.ok(Object.hasOwn(ledger.sources, source), `Unknown source: ${source}`)
  }
}
console.log(`Checked ${slugs.size} research candidates. This ledger does not seed the public directory.`)

const queue = JSON.parse(await readFile(new URL('../research/worldwide-queue.json', import.meta.url)))
const candidates = new Set()
const publicSlugs = new Set(pilotDirectory.churches.map(church => church.slug))
for (const item of queue.candidates) {
  assert.ok(!candidates.has(item.id), `Duplicate worldwide candidate: ${item.id}`)
  candidates.add(item.id)
  assert.match(item.country_code, /^[A-Z]{2}$/)
  if (item.public_slug) assert.ok(publicSlugs.has(item.public_slug), `Unknown public record: ${item.public_slug}`)
  assert.ok(item.needs.length)
  assert.ok(item.source_ids.length)
  for (const source of item.source_ids) assert.ok(Object.hasOwn(queue.sources, source), `Unknown worldwide source: ${source}`)
}
console.log(`Checked ${candidates.size} worldwide discovery leads.`)

const venueReview = JSON.parse(await readFile(new URL('../research/mexico-venue-review.json', import.meta.url)))
const reviewedObjects = new Set()
const matchedSlugs = new Set()
const matchedDenueIds = new Set()
const publishedChurches = new Map(pilotDirectory.churches.map(church => [church.slug, church]))
function checkPublishedVenue(review, precision, sourceUrl) {
  assert.ok(!matchedDenueIds.has(review.denue_id), `Duplicate DENUE ID: ${review.denue_id}`)
  assert.ok(!matchedSlugs.has(review.public_slug), `Duplicate DENUE match: ${review.public_slug}`)
  const church = publishedChurches.get(review.public_slug)
  assert.equal(church?.country_code, 'MX')
  assert.equal(church.precision, precision)
  const localityCode = review.inegi_locality_code
  const positionAttribution = precision === 'street' || localityCode !== undefined ? 'inegi' : 'geonames'
  assert.equal(church.position_attribution, positionAttribution)
  if (localityCode !== undefined) {
    assert.equal(precision, 'locality')
    assert.match(localityCode, /^\d{9}$/)
    const localityUrl = `https://gaia.inegi.org.mx/wscatgeo/v2/localidades/${localityCode}`
    assert.ok(church.sources.some(source => source.url === localityUrl))
    assert.equal(church.address, undefined)
  }
  assert.ok(church.sources.some(source => source.name.endsWith(`Registro ${review.denue_id}`)))
  assert.ok(church.sources.some(source => source.url === sourceUrl))
  matchedSlugs.add(review.public_slug)
  matchedDenueIds.add(review.denue_id)
}

for (const review of venueReview.reviews) {
  assert.match(review.denue_id, /^\d+$/)
  assert.match(review.osm_object, /^(node|way)\/\d+$/)
  assert.ok(!reviewedObjects.has(review.osm_object), `Duplicate OSM object: ${review.osm_object}`)
  reviewedObjects.add(review.osm_object)
  assert.ok(Number.isInteger(review.distance_m) && review.distance_m >= 0)
  if (review.public_slug) {
    checkPublishedVenue(review, 'street', `https://www.openstreetmap.org/${review.osm_object}`)
  } else {
    assert.ok(review.hold_reason)
    if (review.existing_slug) assert.ok(publishedChurches.has(review.existing_slug))
  }
}
for (const review of venueReview.venue_source_reviews) {
  assert.match(review.denue_id, /^\d+$/)
  assert.equal(new URL(review.corroboration_url).protocol, 'https:')
  if (review.public_slug) {
    assert.ok(['locality', 'street'].includes(review.precision))
    assert.ok(review.detail)
    checkPublishedVenue(review, review.precision, review.corroboration_url)
  } else {
    assert.ok(review.hold_reason)
  }
}

const registryLocalityReview = JSON.parse(await readFile(new URL('../research/mexico-registry-locality-review.json', import.meta.url)))
const supplementaryReviews = [
  [registryLocalityReview.legal_name_review, mexicoRegistryLegalNameCongregations],
  [registryLocalityReview.name_variant_review, mexicoRegistryNameVariantCongregations],
  [registryLocalityReview.paired_legal_name_review, mexicoRegistryPairedLegalNameCongregations],
]
const reviewedRegistrationIds = new Set()
function trackRegistration(id) {
  assert.match(id ?? '', /^\d+$/)
  assert.ok(!reviewedRegistrationIds.has(id), `Duplicate registration in locality review: ${id}`)
  reviewedRegistrationIds.add(id)
}

assert.equal(mexicoRegistryLocalityCongregations.length, registryLocalityReview.published_locality_count)
assert.deepEqual(mexicoRegistryStreetCongregations.map(church => church.slug), [
  ...registryLocalityReview.published_street_slugs,
  ...supplementaryReviews.flatMap(([review]) => review.published_street_slugs),
])
const matchedPlaceUrls = new Set()
const registryLocalities = [...mexicoRegistryLocalityCongregations, ...supplementaryReviews.flatMap(([, churches]) => churches)]
for (const church of registryLocalities) {
  const denueId = church.sources[0].name.match(/Registro (\d+)$/)?.[1]
  const placeUrl = church.sources[1].url
  trackRegistration(denueId)
  assert.match(placeUrl, /^https:\/\/www\.geonames\.org\/\d+\/$/)
  assert.ok(!matchedPlaceUrls.has(placeUrl), `Duplicate place in registry locality review: ${placeUrl}`)
  matchedPlaceUrls.add(placeUrl)
  assert.equal(church.address, undefined)
  checkPublishedVenue({ denue_id: denueId, public_slug: church.slug }, 'locality', placeUrl)
}
for (const church of mexicoRegistryStreetCongregations) {
  trackRegistration(church.sources[0].name.match(/Registro (\d+)$/)?.[1])
  assert.ok(matchedSlugs.has(church.slug), `Street venue needs corroboration: ${church.slug}`)
}
for (const hold of registryLocalityReview.held_localities) {
  assert.ok(hold.reason)
  assert.ok(hold.denue_ids.length)
  for (const id of hold.denue_ids) trackRegistration(id)
  for (const slug of hold.existing_slugs ?? []) assert.equal(publishedChurches.get(slug)?.country_code, 'MX')
}
let reviewCount = registryLocalityReview.reviewed_registration_count
for (const [review, churches] of supplementaryReviews) {
  assert.equal(churches.length, review.published_locality_count)
  assert.equal(
    review.reviewed_registration_count,
    review.published_locality_count + review.published_street_slugs.length + review.held_registrations.length,
  )
  for (const hold of review.held_registrations) {
    assert.ok(hold.reason)
    assert.match(hold.locality_key, /^\d{9}$/)
    trackRegistration(hold.denue_id)
    for (const slug of hold.existing_slugs ?? []) assert.equal(publishedChurches.get(slug)?.country_code, 'MX')
  }
  reviewCount += review.reviewed_registration_count
}
assert.equal(reviewedRegistrationIds.size, reviewCount)

const registryChurches = pilotDirectory.churches.filter(church =>
  church.sources.some(source => source.name.startsWith('INEGI · DENUE')),
)
assert.equal(matchedSlugs.size, registryChurches.length)
console.log(`Checked ${reviewedObjects.size} Mexico map comparisons and ${venueReview.venue_source_reviews.length} venue source reviews, including ${matchedSlugs.size} published matches.`)
console.log(`Checked ${reviewedRegistrationIds.size} registrations in the Mexico locality review.`)

const denueCandidatesPath = process.argv[2]
if (denueCandidatesPath) {
  const discovery = JSON.parse(await readFile(denueCandidatesPath))
  assert.equal(discovery.release, venueReview.denue_release, 'DENUE discovery and review releases must match')
  const reviewedIds = new Set([
    ...reviewedRegistrationIds,
    ...matchedDenueIds,
    ...venueReview.reviews.map(review => review.denue_id),
    ...venueReview.venue_source_reviews.map(review => review.denue_id),
  ])
  const byState = new Map()
  for (const { denue_id, state } of discovery.candidates) {
    const counts = byState.get(state) ?? { state, candidates: 0, published: 0, held: 0, pending: 0 }
    counts.candidates++
    if (matchedDenueIds.has(denue_id)) counts.published++
    else if (reviewedIds.has(denue_id)) counts.held++
    else counts.pending++
    byState.set(state, counts)
  }
  console.table([...byState.values()].sort((a, b) => b.pending - a.pending || a.state.localeCompare(b.state, 'es')))
}


const usVenueReview = JSON.parse(await readFile(new URL('../research/us-venue-review.json', import.meta.url)))
const usReviewedObjects = new Set()
const usPublicSlugs = new Set()

function checkUsVenue(review) {
  assert.ok(!usPublicSlugs.has(review.public_slug), `Duplicate U.S. venue: ${review.public_slug}`)
  const church = publishedChurches.get(review.public_slug)
  assert.equal(church?.country_code, 'US')
  assert.equal(church.precision, review.precision)
  if (review.precision === 'locality' || review.address_pending) {
    assert.equal(church.address, undefined)
  } else {
    assert.equal(church.precision, 'street')
    assert.ok(church.address)
  }
  usPublicSlugs.add(church.slug)
  return church
}

for (const review of usVenueReview.reviews) {
  assert.ok(usVenueReview.map_states.includes(review.state))
  assert.match(review.osm_object, /^(node|way|relation)\/\d+$/)
  assert.ok(!usReviewedObjects.has(review.osm_object), `Duplicate U.S. OSM object: ${review.osm_object}`)
  usReviewedObjects.add(review.osm_object)
  if (review.public_slug) {
    const church = checkUsVenue(review)
    if (review.precision === 'street') {
      assert.equal(church.position_attribution, 'osm')
      assert.ok(church.sources.some(source => source.url === `https://www.openstreetmap.org/${review.osm_object}`))
    } else {
      assert.equal(church.position_attribution, 'geonames')
    }
  } else if (review.existing_slug) {
    assert.equal(publishedChurches.get(review.existing_slug)?.country_code, 'US')
  } else {
    assert.ok(review.hold_reason)
  }
}
for (const review of usVenueReview.venue_source_reviews) {
  assert.ok(review.detail)
  assert.equal(new URL(review.corroboration_url).protocol, 'https:')
  const church = checkUsVenue(review)
  assert.ok(church.sources.some(source => source.url === review.corroboration_url))
  if (review.census_source_url) {
    assert.equal(church.precision, 'street')
    assert.match(review.census_source_url, /^https:\/\/www2\.census\.gov\/geo\/tiger\/TIGER2025\/EDGES\/tl_2025_\d{5}_edges\.zip$/)
    assert.ok(church.sources.some(source => source.url === review.census_source_url))
  } else if (review.precision === 'street') {
    assert.ok(church.sources.some(source => new URL(source.url).hostname === 'geocoding.geo.census.gov'))
  } else {
    assert.equal(church.position_attribution, 'geonames')
  }
}
console.log(`Checked ${usReviewedObjects.size} U.S. map reviews and ${usVenueReview.venue_source_reviews.length} venue source reviews, including ${usPublicSlugs.size} published listings.`)
