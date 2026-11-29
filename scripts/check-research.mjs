import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { pilotDirectory } from '../lib/pilot-directory.mjs'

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
