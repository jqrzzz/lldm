import { test } from 'node:test'
import assert from 'node:assert/strict'
import { clusterIndex, mapPoints, maxZoom, pinStatus, separatePins, visiblePins } from '../lib/map-pins.mjs'

const world = [-180, -90, 180, 90]
const sample = [
  { slug: 'south', name: 'San Diego', country_code: 'US', latitude: 32.71, longitude: -117.15 },
  { slug: 'north', name: 'Los Ángeles', country_code: 'US', latitude: 34.05, longitude: -118.24 },
  { slug: 'unknown', latitude: 90.1, longitude: null },
]

test('directory order does not move clusters, and separate points become selectable after zoom', () => {
  const points = mapPoints(sample)
  assert.deepEqual(points, mapPoints(sample.toReversed()))
  assert.equal(points.length, 2)
  const index = clusterIndex(points)
  const [group] = visiblePins(index, world, 0)
  assert.equal(group.slugs.length, 2)
  const singles = visiblePins(index, world, group.zoom)
  assert.deepEqual(singles.map(pin => pin.id).sort(), ['north', 'south'])
})

test('an open group follows verified live changes and expiry without marking archived video live', () => {
  const points = mapPoints(sample)
  const [group] = visiblePins(clusterIndex(points), world, 0)
  const bySlug = new Map(points.map(item => [item.slug, item]))
  const now = Date.parse('2026-12-12T12:00:00Z')
  const live = { kind: 'watch', state: 'live', live_until: new Date(now + 60000).toISOString() }
  const status = (time, demo = false) => pinStatus(group, bySlug, time, demo)
  assert.equal(status(now).place, 'Estados Unidos')
  assert.equal(status(now).live.length, 0)
  bySlug.set('north', { ...bySlug.get('north'), destinations: [live, live] })
  bySlug.set('south', { ...bySlug.get('south'), demoLive: true, destinations: [{ ...live, state: 'ended' }] })
  assert.deepEqual(status(now).live.map(item => item.slug), ['north'])
  assert.deepEqual(status(now, true).live.map(item => item.slug), ['south'])
  assert.equal(status(now + 60000).live.length, 0)
  bySlug.delete('north')
  assert.equal(status(now).live.length, 0)
})

test('churches sharing a location remain selectable in one group even at maximum zoom', () => {
  const points = [sample[0], { ...sample[0], slug: 'other' }]
  const [pin] = visiblePins(clusterIndex(points), world, maxZoom)
  assert.equal(pin.slugs.length, 2)
  assert.ok(pin.zoom > maxZoom)
})

test('touching clusters can still be zoomed and keep all of their churches', () => {
  const left = { lat: 10, lng: -90, slugs: ['a', 'b'], id: 'left', zoom: 6 }
  const right = { lat: 10, lng: -88, slugs: ['c'], id: 'right' }
  const project = ({ lng }) => ({ lng, distanceTo: other => Math.abs(lng - other.lng) * 20 })
  const [group] = separatePins([left, right], 3.5, project)
  assert.deepEqual(group.slugs, ['a', 'b', 'c'])
  assert.equal(group.zoom, 4)
  assert.deepEqual(left.slugs, ['a', 'b'])
})
