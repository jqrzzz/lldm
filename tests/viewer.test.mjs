import assert from 'node:assert/strict'
import { test } from 'node:test'
import { demoChurches } from '../lib/demo.mjs'
import { distanceKm, liveNow, rankedWatchLinks, watchLinks, searchKey, viewerHref, viewerRoute } from '../lib/viewer.mjs'
import { checkYouTube, retryDeadline, youtubeState } from '../lib/youtube.mjs'

test('the demo has no viewing destinations and the live label expires locally', () => {
  assert.ok(demoChurches.every(church => watchLinks(church.destinations).length === 0))
  assert.equal(liveNow({ state: 'live', live_until: '2030-01-01T00:01:00Z' }, Date.parse('2030-01-01T00:00:00Z')), true)
  assert.equal(liveNow({ state: 'live', live_until: '2030-01-01T00:01:00Z' }, Date.parse('2030-01-01T00:01:00Z')), false)
  assert.equal(liveNow({ state: 'unknown', live_until: '2030-01-01T00:01:00Z' }, Date.parse('2030-01-01T00:00:00Z')), false)
  assert.equal(searchKey('  MÉXICO  ').trim(), 'mexico')
})

test('YouTube checks an exact public video and account before asserting live', () => {
  const now = Date.parse('2026-11-30T14:00:00Z')
  const target = { video_id: 'a1b2c3d4e5f', channel_id: 'UC1234567890123456789012' }
  const video = {
    id: target.video_id, status: { privacyStatus: 'public' },
    snippet: { channelId: target.channel_id, liveBroadcastContent: 'live' },
    liveStreamingDetails: { actualStartTime: '2026-11-30T12:00:00Z' },
  }
  assert.equal(youtubeState(video, target, now), 'live')
  assert.equal(youtubeState(undefined, target, now), 'unknown')
  assert.equal(youtubeState({ ...video, status: { privacyStatus: 'unlisted' } }, target, now), 'unknown')
  assert.equal(youtubeState({ ...video, liveStreamingDetails: {} }, target, now), 'unknown')
  assert.equal(youtubeState(video, { ...target, channel_id: 'some-other-account' }, now), 'unknown')
  assert.equal(youtubeState({ ...video, liveStreamingDetails: { actualStartTime: 'invalid' } }, target, now), 'unknown')
  assert.equal(youtubeState(video, target, Date.parse('2026-11-30T11:59:00Z')), 'unknown')
  assert.equal(youtubeState({ ...video, liveStreamingDetails: { ...video.liveStreamingDetails, actualEndTime: '2026-11-30T13:00:00Z' } }, target, now), 'ended')
  assert.equal(youtubeState({ ...video, liveStreamingDetails: { ...video.liveStreamingDetails, actualEndTime: '2026-11-30T11:00:00Z' } }, target, now), 'unknown')
  assert.equal(youtubeState({ ...video, snippet: { ...video.snippet, liveBroadcastContent: 'upcoming' }, liveStreamingDetails: {
    scheduledStartTime: '2026-11-30T15:00:00Z',
  } }, target, now), 'upcoming')
})

test('viewer prefers a direct watch link and ranks a fresh live destination first', () => {
  const now = Date.parse('2026-11-30T12:00:00Z')
  const channel = { kind: 'channel', state: 'unknown' }
  const watch = { kind: 'watch', state: 'unknown' }
  const livePage = { kind: 'broadcast_page', state: 'live', live_until: '2026-11-30T12:01:00Z' }
  assert.deepEqual(rankedWatchLinks([channel, watch, livePage], now), [livePage, watch, channel])
  assert.deepEqual(rankedWatchLinks([channel, watch, livePage], now + 60000), [watch, livePage, channel])
})

test('a church channel takes precedence after a direct live observation expires', () => {
  const now = Date.parse('2026-12-03T00:00:00Z')
  const channel = { kind: 'channel', state: 'unknown' }
  const recording = { kind: 'watch', state: 'ended' }
  const liveWatch = { kind: 'watch', state: 'live', live_until: '2026-12-03T00:01:00Z' }
  assert.equal(rankedWatchLinks([recording, channel], now)[0], channel)
  assert.equal(rankedWatchLinks([recording], now)[0], recording)
  assert.equal(rankedWatchLinks([recording, channel, liveWatch], now)[0], liveWatch)
  assert.equal(rankedWatchLinks([recording, liveWatch, channel], now + 60000)[0], channel)
})

test('church and tab URLs reopen the intended screen and preserve unrelated parameters', () => {
  const base = 'https://mi-iglesia.example/?vista=mapa&ref=directorio'
  const church = { view: 'detail', slug: 'national-city', demo: false }
  const href = viewerHref(base, church)
  assert.equal(href, '/?ref=directorio&iglesia=national-city')
  assert.deepEqual(viewerRoute(new URL(href, base).searchParams), church)
  const demo = { view: 'streams', slug: null, demo: true }
  assert.deepEqual(viewerRoute(new URL(viewerHref(base, demo), base).searchParams), demo)
  assert.deepEqual(viewerRoute(new URLSearchParams('iglesia=https%3A%2F%2Fexample.org')), {
    view: 'home', slug: null, demo: false,
  })
})

test('YouTube request scopes its lookup and handles a rate limit without parsing video state', async () => {
  const reply = await checkYouTube(['a1b2c3d4e5f'], 'placeholder', async (url, options) => {
    assert.equal(url.origin, 'https://www.googleapis.com')
    assert.equal(url.searchParams.get('id'), 'a1b2c3d4e5f')
    assert.equal(url.searchParams.has('key'), false)
    assert.equal(options.headers['X-Goog-Api-Key'], 'placeholder')
    return new Response('', { status: 429, headers: { 'Retry-After': '120' } })
  })
  assert.deepEqual(reply, { error: 'YouTube HTTP 429', status: 429, retryAfter: '120' })
})

test('YouTube cooldown respects retry delays across scheduler runs', () => {
  const now = Date.parse('2026-11-30T12:00:00Z')
  assert.equal(retryDeadline(429, '1200', now).toISOString(), '2026-11-30T12:20:00.000Z')
  assert.equal(retryDeadline(429, '120', now).toISOString(), '2026-11-30T12:10:00.000Z')
  assert.equal(retryDeadline(503, 'Mon, 30 Nov 2026 12:15:00 GMT', now).toISOString(), '2026-11-30T12:15:00.000Z')
  assert.equal(retryDeadline(403, null, now).toISOString(), '2026-11-30T13:00:00.000Z')
})

test('nearby churches use the shortest distance across the date line and exclude missing positions', () => {
  const origin = { latitude: 0, longitude: 179.9 }
  assert.equal(distanceKm(origin, origin), 0)
  const km = distanceKm(origin, { latitude: 0, longitude: -179.9 })
  assert.ok(km > 22 && km < 23)
  assert.equal(distanceKm(origin, { latitude: null, longitude: null }), Infinity)
  assert.equal(distanceKm(origin, { latitude: 100, longitude: 0 }), Infinity)
})
