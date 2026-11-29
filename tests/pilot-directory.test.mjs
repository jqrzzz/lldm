import assert from 'node:assert/strict'
import { test } from 'node:test'
import { pilotDirectory } from '../lib/pilot-directory.mjs'

test('the reviewed pilot keeps approximate pins, attributable sources, and public links separate from live status', () => {
  assert.ok(pilotDirectory.churches.length > 1)
  const slugs = new Set()
  for (const church of pilotDirectory.churches) {
    assert.ok(!slugs.has(church.slug))
    slugs.add(church.slug)
    assert.ok(Number.isFinite(church.latitude) && Math.abs(church.latitude) <= 90)
    assert.ok(Number.isFinite(church.longitude) && Math.abs(church.longitude) <= 180)
    assert.ok(['locality', 'street'].includes(church.precision))
    assert.ok(church.sources.length >= 2)
    assert.match(church.reviewed_on, /^\d{4}-\d{2}-\d{2}$/)
    new Intl.DateTimeFormat('es', { timeZone: church.time_zone })
  }

  for (const target of [...pilotDirectory.churches.flatMap(church => church.destinations), ...pilotDirectory.broadcasts]) {
    assert.equal(new URL(target.url).protocol, 'https:')
    assert.equal(target.state, 'unknown')
    assert.equal(target.live_until, undefined)
  }
})
