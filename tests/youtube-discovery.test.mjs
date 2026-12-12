import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createYouTubeDiscovery } from '../lib/youtube-discovery.mjs'
import { liveNow } from '../lib/viewer.mjs'

const houston = 'UC0pWIUTOqVky7m32bOYkwgQ'
const central = 'UC1234567890123456789012'
const local = 'UC2345678901234567890123'
const config = { LIVE_YOUTUBE_API_KEY: 'test-only-api-key' }
const directory = {
  configured: false, broadcasts: [],
  churches: [
    { slug: 'us-tx-houston-central', destinations: [{ kind: 'channel', provider: 'youtube', url: 'https://www.youtube.com/channel/' + houston }] },
    { slug: 'test-local', destinations: [] },
  ],
}
function video(id, channelId) {
  return {
    id, snippet: { channelId, liveBroadcastContent: 'live' }, status: { privacyStatus: 'public' },
    liveStreamingDetails: { actualStartTime: '2026-12-12T10:00:00Z' },
  }
}

function setup() {
  const state = {
    time: Date.parse('2026-12-12T10:05:00Z'),
    calls: [],
    videos: [video('church-0001', houston), video('public-0001', central)],
    ids: { [houston]: ['church-0001'], [central]: ['public-0001'], [local]: ['nearby-0001'] },
  }
  async function request(url, options) {
    state.calls.push({ url, options })
    const params = url.searchParams
    if (url.pathname.endsWith('/channels')) {
      const id = params.get('forHandle') === 'IglesiaLaLuzdelMundo' ? central : params.get('id')
      return Response.json({ items: [{ id, contentDetails: { relatedPlaylists: { uploads: 'uploads-' + id } } }] })
    }
    if (url.pathname.endsWith('/playlistItems')) {
      if (state.blockPlaylist) return new Response(null, { status: 403 })
      const ids = state.ids[params.get('playlistId').slice('uploads-'.length)]
      return Response.json({ items: ids.map(videoId => ({ contentDetails: { videoId } })) })
    }
    if (url.pathname.endsWith('/videos')) {
      return state.error?.() ?? Response.json({ items: state.videos })
    }
    throw new Error('Unexpected provider request')
  }
  const discover = createYouTubeDiscovery({ request, now: () => state.time })
  state.read = (env = config, base = directory) => discover(base, env)
  return state
}

test('YouTube discovery is opt-in and skips unavailable directories', async () => {
  const s = setup()
  assert.equal(await s.read({}), directory)
  const outage = { ...directory, unavailable: true }
  assert.equal(await s.read(config, outage), outage)
  assert.equal(s.calls.length, 0)
})

test('official publisher and exact congregation resolve separately, sharing API requests and expiring locally', async () => {
  const s = setup()
  const [page, cron] = await Promise.all([s.read(), s.read()])
  assert.equal(page.configured, true)
  assert.deepEqual(page, cron)
  assert.equal(s.calls.length, 5)
  assert.deepEqual(s.calls.map(({ url }) => url.pathname.split('/').at(-1)),
    ['channels', 'channels', 'playlistItems', 'playlistItems', 'videos'])
  assert.equal(s.calls[0].url.searchParams.get('forHandle'), 'IglesiaLaLuzdelMundo')
  assert.equal(s.calls[1].url.searchParams.get('id'), houston)
  assert.equal(s.calls[4].url.searchParams.get('id'), 'public-0001,church-0001')
  for (const { url, options } of s.calls) {
    assert.equal(url.origin, 'https://www.googleapis.com')
    assert.equal(url.searchParams.has('key'), false)
    assert.equal(options.headers['X-Goog-Api-Key'], config.LIVE_YOUTUBE_API_KEY)
    assert.equal(options.redirect, 'error')
    assert.equal(options.cache, 'no-store')
  }
  assert.equal(JSON.stringify(page).includes(config.LIVE_YOUTUBE_API_KEY), false)
  assert.equal(page.broadcasts[0].publisher, 'La Luz del Mundo')
  assert.equal(page.broadcasts[0].url, 'https://www.youtube.com/watch?v=public-0001')
  const service = page.churches[0].destinations[0]
  assert.equal(service.kind, 'watch')
  assert.equal(service.url, 'https://www.youtube.com/watch?v=church-0001')
  assert.equal(liveNow(service, s.time), true)
  assert.equal(liveNow(service, s.time + 135000), false)
  assert.deepEqual(page.churches[0].destinations.slice(1), directory.churches[0].destinations)
  assert.equal(directory.churches[0].destinations.length, 1)
  s.time += 59999
  await s.read()
  assert.equal(s.calls.length, 5)
  s.time++
  s.videos = []
  const ended = await s.read()
  assert.equal(s.calls.length, 8)
  assert.deepEqual(ended, { ...directory, configured: true })
})

test('ignores unrelated, upcoming, ended, unlisted and unverified videos', async () => {
  const s = setup()
  const ids = Array.from({ length: 5 }, (_, i) => 'mismatch-0' + i)
  s.ids[houston] = ids
  s.ids[central] = []
  s.videos.push(...ids.map(id => video(id, houston)))
  s.videos[2].snippet.channelId = central
  s.videos[3].status.privacyStatus = 'unlisted'
  s.videos[4].snippet.liveBroadcastContent = 'upcoming'
  s.videos[5].liveStreamingDetails.actualEndTime = '2026-12-12T10:03:00Z'
  delete s.videos[6].liveStreamingDetails.actualStartTime
  assert.deepEqual(await s.read(), { ...directory, configured: true })
})

test('an editorial end cannot be overwritten and additional mappings are constrained to valid channels', async () => {
  const s = setup()
  const ended = { url: 'https://www.youtube.com/watch?v=church-0001', state: 'ended' }
  s.videos.push(video('nearby-0001', local))
  const base = {
    ...directory,
    churches: [{ ...directory.churches[0], destinations: [ended] }, directory.churches[1]],
  }
  const extra = JSON.stringify({ 'test-local': local, bad: 'https://unrelated.example' })
  const page = await s.read({ ...config, LIVE_YOUTUBE_CHANNELS: extra }, base)
  assert.deepEqual(page.churches[0].destinations, [ended])
  assert.equal(page.churches[1].destinations[0].url, 'https://www.youtube.com/watch?v=nearby-0001')
  assert.equal(s.calls.length, 7)
})

test('failed video recheck clears fresh links and honors provider cooldown across readers', async () => {
  const s = setup()
  await s.read()
  s.time += 60000
  s.error = () => new Response(null, { status: 429, headers: { 'Retry-After': '1200' } })
  assert.deepEqual(await s.read(), { ...directory, configured: true })
  assert.equal(s.calls.length, 8)
  s.error = null
  s.time += 1199999
  assert.deepEqual(await s.read(), { ...directory, configured: true })
  assert.equal(s.calls.length, 8)
  s.time++
  assert.equal((await s.read()).broadcasts.length, 1)
  assert.equal(s.calls.length, 11)
})

test('quota errors on discovery stop the batch and defer new attempts', async () => {
  const s = setup()
  s.blockPlaylist = true
  assert.deepEqual(await s.read(), { ...directory, configured: true })
  assert.equal(s.calls.length, 4)
  s.time += 3599999
  s.blockPlaylist = false
  await s.read()
  assert.equal(s.calls.length, 4)
  s.time++
  assert.equal((await s.read()).broadcasts.length, 1)
})
