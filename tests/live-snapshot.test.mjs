import { test } from 'node:test'
import assert from 'node:assert/strict'
import { liveSnapshot, mergeLiveSnapshot, nextExpiry } from '../lib/live-snapshot.mjs'
import { isChurchLive, rankedWatchLinks } from '../lib/viewer.mjs'

const now = Date.parse('2026-12-13T15:00:00Z')
const later = new Date(now + 60000).toISOString()
const channel = { id: 'channel', kind: 'channel', provider: 'youtube', state: 'unknown', url: 'https://www.youtube.com/@example' }
const live = { id: 'live', kind: 'watch', provider: 'youtube', state: 'live', live_until: later, url: 'https://www.youtube.com/watch?v=12345678901' }
const ended = { ...live, id: 'ended', state: 'ended', url: 'https://www.youtube.com/watch?v=abcdefghijk' }
const zoom = { ...live, id: 'join', kind: 'join', provider: 'zoom', url: 'https://us02web.zoom.us/j/12345678901' }
const central = { ...live, id: 'central', publisher: 'Ejemplo', url: 'https://www.youtube.com/watch?v=ZZZZZZZZZZZ' }
const base = {
  configured: false, confirmations: true, unavailable: false,
  churches: [
    { slug: 'example', destinations: [channel, ended], address: 'address', sources: ['source'] },
    { slug: 'second', destinations: [] },
  ],
  broadcasts: [{ ...channel, id: 'other-channel', publisher: 'Ejemplo' }],
}

test('the live response projects only fresh public destinations and host attribution', () => {
  const extra = { password: 'private', metadata: 'private', label: 'private' }
  const directory = {
    ...base,
    churches: [
      { ...base.churches[0], destinations: [
        ...base.churches[0].destinations, { ...live, ...extra, confirmation: 'host' },
        { ...live, live_until: new Date(now).toISOString() }, { ...live, kind: 'official_site' },
        { ...live, url: 'https://example.org/live?%74oken=private' }, { ...live, url: 'https://private@example.org' },
        { ...live, url: 'javascript:private' }, { ...zoom, url: zoom.url + '?pwd=private' },
        { ...zoom, url: 'https://zoom.us.evil.example/j/12345678901' },
      ] },
      base.churches[1],
      { slug: 'demo', demoLive: true, destinations: [live] },
    ],
    broadcasts: [...base.broadcasts, { ...central, ...extra }, { ...central, state: 'upcoming' }],
  }
  const snapshot = liveSnapshot(directory, now)
  assert.deepEqual(snapshot, {
    checkedAt: now, configured: false, confirmations: true, error: false,
    churches: [{ slug: 'example', destinations: [{ ...live, confirmation: 'host' }] }],
    broadcasts: [central],
  })
  assert.equal(nextExpiry(snapshot), now + 60000)
  assert.deepEqual(liveSnapshot(directory, now + 60000).churches, [])
})

test('a sparse update reaches church and central lists without changing the base or unrelated records', () => {
  const snapshot = liveSnapshot({
    ...base, configured: true,
    churches: [{ ...base.churches[0], destinations: [zoom, live] }],
    broadcasts: [central],
  }, now)
  const directory = mergeLiveSnapshot(base, snapshot, now)
  assert.equal(directory.configured, true)
  assert.equal(directory.churches[1], base.churches[1])
  assert.deepEqual(directory.churches[0].destinations, [zoom, live, channel, ended])
  assert.deepEqual(directory.broadcasts, [central, ...base.broadcasts])
  assert.deepEqual(base.churches[0].destinations, [channel, ended])
  assert.ok(isChurchLive(directory.churches[0], now))
  assert.equal(rankedWatchLinks(directory.churches[0].destinations, now)[0].provider, 'zoom')
  const expired = mergeLiveSnapshot(base, snapshot, now + 60000)
  assert.deepEqual(expired.churches, base.churches)
  assert.deepEqual(expired.broadcasts, base.broadcasts)
  assert.equal(nextExpiry(expired), Infinity)
})

test('expiry and an empty check revoke direct live links from the original page, even while offline', () => {
  const initial = {
    ...base,
    churches: [{ ...base.churches[0], destinations: [live, zoom, channel, ended] }],
    broadcasts: [central, { ...base.broadcasts[0], state: 'live', live_until: later }],
  }
  const revoked = mergeLiveSnapshot(initial, liveSnapshot(base, now), now)
  const offline = mergeLiveSnapshot(initial, null, now + 60000)
  for (const result of [revoked, offline]) {
    assert.deepEqual(result.churches[0].destinations, [channel, ended])
    assert.equal(result.broadcasts.length, 1)
    assert.equal(result.broadcasts[0].state, 'unknown')
    assert.equal(result.broadcasts[0].url, channel.url)
    assert.equal(nextExpiry(result), Infinity)
  }
})

test('temporary overrides preserve saved channels and never resurrect recordings', () => {
  const activeChannel = { ...channel, state: 'live', live_until: later }
  const snapshot = liveSnapshot({
    ...base, churches: [{ slug: 'example', destinations: [activeChannel, { ...ended, state: 'live' }] }],
  }, now)
  const result = mergeLiveSnapshot(base, snapshot, now)
  assert.deepEqual(result.churches[0].destinations, [activeChannel, ended])
  assert.deepEqual(mergeLiveSnapshot(base, snapshot, now + 60000), base)
  assert.equal(mergeLiveSnapshot(base, liveSnapshot(base, now), now), base)
})

test('a disconnected feed cannot claim a successful check and independent live providers still work', () => {
  const inactive = liveSnapshot({ ...base, confirmations: false }, now)
  assert.equal(inactive.checkedAt, null)
  assert.equal(inactive.error, false)
  for (const cause of ['confirmationError', 'youTubeError']) {
    const failed = liveSnapshot({ ...base, configured: true, [cause]: true, broadcasts: [central] }, now)
    assert.equal(failed.checkedAt, null)
    assert.equal(failed.error, true)
    assert.deepEqual(failed.broadcasts, [central])
  }
  assert.equal(liveSnapshot(base, now).checkedAt, now)
})
