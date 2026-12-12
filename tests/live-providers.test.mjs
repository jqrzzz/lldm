import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createDirectoryMonitor } from '../lib/live-providers.mjs'
import { liveNow, rankedWatchLinks } from '../lib/viewer.mjs'

const now = Date.parse('2026-12-12T12:00:00Z')
const channel = { id: 'one', provider: 'facebook', kind: 'channel', url: 'https://www.facebook.com/one/', state: 'unknown' }
const directory = {
  churches: [{ slug: 'one', destinations: [channel] }, { slug: 'two', destinations: [] }],
  broadcasts: [], configured: false, unavailable: false,
}
const facebook = {
  provider: 'facebook', slug: 'one', pageId: '222222222', publicApproved: true, pageToken: 'page-secret',
}
const event = {
  status: 'LIVE_NOW', from: { id: facebook.pageId }, broadcast_start_time: '2026-12-12T11:45:00+0000',
  permalink_url: 'https://www.facebook.com/one/videos/333333333/',
  video: { id: '333333333', published: true, privacy: { value: 'EVERYONE' } },
}
const zoom = {
  provider: 'zoom', slug: 'two', joinUrl: 'https://us02web.zoom.us/j/12345678901', publicApproved: true,
  accountId: 'account', clientId: 'client', clientSecret: 's2s-secret', hostId: 'host',
}
const meeting = {
  status: 'started', host_id: zoom.hostId, id: 12345678901, settings: { private_meeting: false, use_pmi: false },
  join_url: zoom.joinUrl + '?pwd=private', start_url: 'private', password: 'private',
}

test('live overlays require explicit approval, an existing published church and strict provider configuration', async () => {
  let requests = 0
  const check = createDirectoryMonitor({ request: () => { requests++ } })
  for (const raw of ['', 'invalid', '{}', '[]', JSON.stringify(Array(13).fill(facebook)),
    JSON.stringify([facebook, { ...facebook, slug: 'two' }]),
    JSON.stringify([zoom, { ...zoom, slug: 'one', joinUrl: 'https://zoom.us/j/12345678901' }]), JSON.stringify([
    { ...facebook, publicApproved: 'true' }, { ...facebook, pageId: 'abc' },
    { ...facebook, slug: 'retired' }, { ...facebook, pageToken: '' }, { ...zoom, publicApproved: false },
    ...[meeting.join_url, 'https://fakezoom.us/j/12345678901', 'https://zoom.us@bad.test/j/12345678901',
      'http://zoom.us/j/12345678901', 'https://zoom.us/s/12345678901', 'https://zoom.us/j/12345678901#token',
    ].map(joinUrl => ({ ...zoom, joinUrl })),
  ])]) assert.equal(await check(directory, raw), directory)
  const unavailable = { ...directory, unavailable: true }
  assert.equal(await check(unavailable, JSON.stringify([facebook])), unavailable)
  assert.equal(requests, 0)
})

test('a public video owned by the enrolled Page glows until expiry, then a failed recheck removes it', async () => {
  let time = now
  const calls = []
  const check = createDirectoryMonitor({ now: () => time, request: async (url, options) => {
    calls.push({ url, options })
    return calls.length === 1
      ? Response.json({ data: [event], paging: { next: 'page-secret' } })
      : new Response('', { status: 429, headers: { 'Retry-After': '900' } })
  } })
  const config = JSON.stringify([facebook])
  const [first, second] = await Promise.all([check(directory, config), check(directory, config)])
  assert.equal(calls.length, 1)
  const { url, options } = calls[0]
  assert.equal(url.origin + url.pathname, 'https://graph.facebook.com/v24.0/222222222/live_videos')
  assert.equal(url.searchParams.get('broadcast_status'), '["LIVE"]')
  assert.equal(url.searchParams.get('source'), 'owner')
  assert.equal(url.searchParams.has('access_token'), false)
  assert.equal(options.headers.Authorization, 'Bearer page-secret')
  assert.equal(options.redirect, 'error')
  assert.equal(options.cache, 'no-store')
  assert.equal(first.configured, true)
  assert.deepEqual(first, second)
  assert.equal(first.churches[1], directory.churches[1])
  const primary = rankedWatchLinks(first.churches[0].destinations, now)[0]
  assert.equal(primary.url, 'https://www.facebook.com/222222222/videos/333333333/')
  assert.equal(primary.kind, 'watch')
  assert.equal(liveNow(primary, now), true)
  assert.equal(liveNow(primary, now + 135_000), false)
  assert.doesNotMatch(JSON.stringify(first), /secret/)
  assert.deepEqual(directory.churches[0].destinations, [channel])
  time += 60_000
  assert.deepEqual((await check(directory, config)).churches, directory.churches)
  time += 700_000
  assert.deepEqual((await check(directory, config)).churches, directory.churches)
  assert.equal(calls.length, 2)
  assert.equal(await check(directory, ''), directory)
})

test('a Facebook filter alone, a recording, a nonpublic video or an unverified link cannot trigger an alert', async () => {
  const data = [
    { ...event, status: 'LIVE' }, { ...event, status: 'VOD' }, { ...event, from: { id: 'other' } },
    { ...event, broadcast_start_time: '2027-01-01T01:00:00Z' }, { ...event, targeting: { countries: ['US'] } },
    { ...event, video: { ...event.video, published: false } }, { ...event, video: { ...event.video, privacy: null } },
    { ...event, video: { ...event.video, privacy: { value: 'SELF' } } },
    { ...event, permalink_url: '/one/videos/999/' }, { ...event, permalink_url: 'https://example.com/one/videos/333333333/' },
  ]
  const check = createDirectoryMonitor({ now: () => now, request: async () => Response.json({ data }) })
  assert.deepEqual((await check(directory, JSON.stringify([facebook]))).churches, directory.churches)
})

test('a verified recording with the same URL stays ended and revoking approval invalidates the cache', async () => {
  const check = createDirectoryMonitor({ now: () => now, request: async () => Response.json({ data: [event] }) })
  const config = JSON.stringify([facebook])
  const recording = { url: 'https://www.facebook.com/222222222/videos/333333333/', kind: 'watch', state: 'ended' }
  const withRecording = { ...directory, churches: [{ slug: 'one', destinations: [recording] }] }
  assert.deepEqual((await check(withRecording, config)).churches, withRecording.churches)
  assert.equal((await check(directory, config)).churches[0].destinations[0].state, 'live')
  assert.equal(await check(directory, JSON.stringify([{ ...facebook, publicApproved: false }])), directory)
})

test('Zoom checks use account OAuth, the approved route and matching host, with no private invitation data', async () => {
  let time = now
  let active = meeting
  const calls = []
  const check = createDirectoryMonitor({ now: () => time, request: async (url, options) => {
    calls.push({ url, options })
    if (url === 'https://zoom.us/oauth/token') return Response.json({ access_token: 'token-secret', expires_in: 3600 })
    if (url instanceof URL) throw new Error('A different provider failed')
    return Response.json(active)
  } })
  const config = JSON.stringify([zoom, facebook])
  const result = await check(directory, config)
  const [token, , lookup] = calls
  assert.equal(token.options.method, 'POST')
  assert.equal(token.options.body.get('grant_type'), 'account_credentials')
  assert.equal(token.options.body.get('account_id'), zoom.accountId)
  assert.equal(token.options.headers.Authorization, 'Basic ' + Buffer.from('client:s2s-secret').toString('base64'))
  assert.equal(lookup.url, 'https://api.zoom.us/v2/meetings/12345678901')
  assert.equal(lookup.options.headers.Authorization, 'Bearer token-secret')
  assert.deepEqual(result.churches[0].destinations, [channel])
  const [join] = result.churches[1].destinations
  assert.equal(join.url, zoom.joinUrl)
  assert.equal(join.kind, 'join')
  assert.equal(liveNow(join, now), true)
  assert.doesNotMatch(JSON.stringify(result), /private|secret|host|client/)
  for (const patch of [{ status: 'waiting' }, { id: 12345678902 }, { host_id: 'other' }, { settings: {} },
    { settings: { private_meeting: true } }, { settings: { private_meeting: false, use_pmi: true } }]) {
    time += 60_000
    active = { ...meeting, ...patch }
    assert.deepEqual((await check(directory, config)).churches, directory.churches)
  }
  assert.equal(calls.filter(call => call.url === 'https://zoom.us/oauth/token').length, 1)
})
