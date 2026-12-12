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
    { slug: 'test-local', time_zone: 'America/Los_Angeles', destinations: [] },
  ],
}
function video(id, channelId) {
  return {
    id, snippet: { channelId, liveBroadcastContent: 'live' }, status: { privacyStatus: 'public' },
    liveStreamingDetails: { actualStartTime: '2026-12-12T10:00:00Z' },
  }
}

function setup(cacheSearch) {
  const state = {
    time: Date.parse('2026-12-12T10:05:00Z'),
    calls: [], search: {},
    videos: [video('church-0001', houston), video('public-0001', central)],
    ids: { [houston]: ['church-0001'], [central]: ['public-0001'], [local]: ['nearby-0001'] },
  }
  async function request(url, options) {
    state.calls.push({ url, options })
    const params = url.searchParams
    if (url.pathname.endsWith('/channels')) {
      const id = params.get('forHandle') === 'IglesiaLaLuzdelMundo' ? central : params.get('id')
      if (id === state.failedChannel) return Response.json({ items: [] })
      return Response.json({ items: [{ id, contentDetails: { relatedPlaylists: { uploads: 'uploads-' + id } } }] })
    }
    if (url.pathname.endsWith('/playlistItems')) {
      if (state.blockPlaylist || params.get('playlistId') === 'uploads-' + state.failedPlaylist) {
        return new Response(null, { status: 403 })
      }
      const ids = state.ids[params.get('playlistId').slice('uploads-'.length)]
      return Response.json({ items: ids.map(videoId => ({ contentDetails: { videoId } })) })
    }
    if (url.pathname.endsWith('/search')) {
      const id = params.get('channelId')
      return state.searchError?.() ?? Response.json({ items: state.search[id] ?? [] })
    }
    if (url.pathname.endsWith('/videos')) {
      return state.error?.() ?? Response.json({ items: state.videos })
    }
    throw new Error('Unexpected provider request')
  }
  const discover = createYouTubeDiscovery({ request, now: () => state.time, cacheSearch })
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
    if (url.pathname.endsWith('/videos')) assert.equal(options.cache, 'no-store')
    else assert.equal(options.next.revalidate, url.pathname.endsWith('/channels') ? 21600 : 60)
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
  assert.deepEqual(ended, { ...directory, configured: true, youTubeError: false })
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
  assert.deepEqual(await s.read(), { ...directory, configured: true, youTubeError: false })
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
  assert.deepEqual(await s.read(), { ...directory, configured: true, youTubeError: true })
  assert.equal(s.calls.length, 8)
  s.error = null
  s.time += 1199999
  assert.deepEqual(await s.read(), { ...directory, configured: true, youTubeError: true })
  assert.equal(s.calls.length, 8)
  s.time++
  assert.equal((await s.read()).broadcasts.length, 1)
  assert.equal(s.calls.length, 11)
})

test('quota errors on all playlists stop the batch and defer new attempts', async () => {
  const s = setup()
  s.blockPlaylist = true
  assert.deepEqual(await s.read(), { ...directory, configured: true, youTubeError: true })
  assert.equal(s.calls.length, 4)
  s.time += 3599999
  s.blockPlaylist = false
  await s.read()
  assert.equal(s.calls.length, 4)
  s.time++
  assert.equal((await s.read()).broadcasts.length, 1)
})

const searches = state => state.calls.filter(call => call.url.pathname.endsWith('/search'))
const candidate = (channelId, videoId) => ({ id: { videoId }, snippet: { channelId } })

test('Sunday searches find missing uploads and verify video details again even within a search slot', async () => {
  const s = setup()
  s.time = Date.parse('2026-12-13T15:45:00Z') // Sunday 09:45 in both local time zones
  s.ids[houston] = []
  s.ids[central] = []
  s.search[houston] = [candidate(houston, 'church-0001')]
  const [page] = await Promise.all([s.read(), s.read()])
  assert.equal(page.churches[0].destinations[0].state, 'live')
  assert.equal(page.broadcasts.length, 0)
  const requests = searches(s)
  assert.equal(requests.length, 2)
  assert.deepEqual(requests.map(call => call.url.searchParams.get('channelId')).sort(), [central, houston].sort())
  for (const { url, options } of requests) {
    assert.equal(url.searchParams.get('eventType'), 'live')
    assert.equal(url.searchParams.get('type'), 'video')
    assert.equal(url.searchParams.has('key'), false)
    assert.equal(options.headers['X-Goog-Api-Key'], config.LIVE_YOUTUBE_API_KEY)
  }
  s.time += 60_000
  s.videos[0].liveStreamingDetails.actualEndTime = new Date(s.time).toISOString()
  assert.deepEqual(await s.read(), { ...directory, configured: true, youTubeError: false })
  assert.equal(searches(s).length, 2)
  assert.equal(s.calls.filter(call => call.url.pathname.endsWith('/videos')).length, 2)
  s.time += 4 * 60_000
  await s.read()
  assert.equal(searches(s).length, 4)
})

test('search hints with wrong channel, mismatched video owner or future start never create a live badge', async () => {
  const s = setup()
  s.time = Date.parse('2026-12-13T22:45:00Z')
  s.ids[houston] = []
  s.ids[central] = []
  s.search[houston] = [candidate(central, 'church-0001'), candidate(houston, 'public-0001')]
  s.search[central] = [candidate(central, 'future-0001'), candidate(central, 'invalid')]
  const future = video('future-0001', central)
  future.liveStreamingDetails.actualStartTime = '2026-12-14T00:00:00Z'
  s.videos.push(future)
  assert.deepEqual(await s.read(), { ...directory, configured: true, youTubeError: false })
  assert.equal(s.calls.at(-1).url.searchParams.get('id'), 'future-0001,public-0001')
})

test('Sunday boundaries account for daylight saving in Houston and use the local day across midnight UTC', async () => {
  const s = setup()
  for (const [time, expected] of [
    ['2027-06-13T13:59:00Z', []],
    ['2027-06-13T14:00:00Z', [houston]],
    ['2027-06-13T15:00:00Z', [central, houston]],
    ['2027-06-13T17:00:00Z', [central]],
    ['2027-06-13T18:00:00Z', []],
    ['2027-06-13T21:29:00Z', []],
    ['2027-06-13T21:30:00Z', [houston]],
    ['2027-06-14T00:00:00Z', [central]],
    ['2027-06-14T00:30:00Z', []],
    ['2027-06-14T15:30:00Z', []],
  ]) {
    s.calls = []
    s.time = Date.parse(time)
    await s.read()
    assert.deepEqual(searches(s).map(call => call.url.searchParams.get('channelId')).sort(), expected.sort(), time)
  }
})

test('shared search cache isolates slots and channels while workers still validate current video status', async () => {
  const cache = new Map()
  function shared(key, read) {
    const name = JSON.stringify(key)
    if (!cache.has(name)) cache.set(name, read())
    return cache.get(name)
  }
  const worker = setup(shared)
  const page = setup(shared)
  worker.time = page.time = Date.parse('2026-12-13T15:45:00Z')
  for (const s of [worker, page]) {
    s.ids[central] = []
    s.ids[houston] = []
  }
  worker.search[houston] = [candidate(houston, 'church-0001')]
  assert.equal((await worker.read()).churches[0].destinations[0].state, 'live')
  page.videos[0].status.privacyStatus = 'private'
  assert.deepEqual(await page.read(), { ...directory, configured: true, youTubeError: false })
  assert.equal(searches(page).length, 0)
  assert.equal(page.calls.at(-1).url.searchParams.get('id'), 'church-0001')
  page.time += 10 * 60_000
  await page.read()
  assert.equal(searches(page).length, 2)
})

test('Sunday search budget stays at 60 calls with up to four channels and continuous refresh', async () => {
  const other = 'UC3456789012345678901234'
  const base = { ...directory, churches: [...directory.churches, { slug: 'other', time_zone: 'America/New_York' }] }
  for (const env of [config, { ...config, LIVE_YOUTUBE_CHANNELS: JSON.stringify({ 'test-local': local, other }) }]) {
    const s = setup()
    s.ids[other] = []
    const start = Date.parse('2026-12-13T13:55:00Z')
    for (let minute = 0; minute <= 13 * 60; minute += 5) {
      s.time = start + minute * 60_000
      await s.read(env, base)
    }
    assert.equal(searches(s).length, 60)
  }
})

test('search throttling observes Retry-After without inventing services or blocking verified uploads', async () => {
  const s = setup()
  s.time = Date.parse('2026-12-13T15:45:00Z')
  s.searchError = () => new Response(null, { status: 429, headers: { 'Retry-After': '1200' } })
  const page = await s.read()
  assert.equal(page.youTubeError, true)
  assert.equal(page.churches[0].destinations[0].state, 'live')
  s.time += 10 * 60_000
  assert.equal((await s.read()).youTubeError, true)
  assert.equal(searches(s).length, 2)
  s.time += 10 * 60_000
  await s.read()
  assert.equal(searches(s).length, 4)
})

test('stale or cross-channel search cache entries are discarded before verification', async () => {
  const s = setup(({ slot, channelId }) => ({
    slot: channelId === houston ? slot - 10 : slot,
    channelId: houston, ids: ['church-0001', 'public-0001'],
  }))
  s.ids[central] = []
  s.ids[houston] = []
  s.time = Date.parse('2026-12-13T15:45:00Z')
  assert.deepEqual(await s.read(), { ...directory, configured: true, youTubeError: true })
  assert.equal(s.calls.some(call => call.url.pathname.endsWith('/videos')), false)
})

test('a warm process keeps verifying the final Sunday search IDs briefly after the window closes', async () => {
  const s = setup()
  s.time = Date.parse('2026-12-13T17:59:00Z')
  s.ids[houston] = []
  s.search[houston] = [candidate(houston, 'church-0001')]
  await s.read()
  s.time += 60_000
  assert.equal((await s.read()).churches[0].destinations[0].state, 'live')
  s.time += 50 * 60_000
  assert.deepEqual((await s.read()).churches, directory.churches)
  assert.equal(searches(s).length, 2)
})

test('one throttled playlist leaves other channels verifiable and retries independently', async () => {
  const s = setup()
  s.failedPlaylist = houston
  const first = await s.read()
  assert.equal(first.youTubeError, true)
  assert.equal(first.broadcasts[0].state, 'live')
  assert.deepEqual(first.churches, directory.churches)
  assert.equal(s.calls.at(-1).url.searchParams.get('id'), 'public-0001')
  s.failedPlaylist = null
  s.time += 60_000
  const during = await s.read()
  assert.equal(during.youTubeError, true)
  assert.equal(during.broadcasts[0].state, 'live')
  assert.deepEqual(during.churches, directory.churches)
  assert.equal(s.calls.filter(call => call.url.searchParams.get('playlistId') === 'uploads-' + houston).length, 1)
  s.time += 59 * 60_000
  const recovered = await s.read()
  assert.equal(recovered.youTubeError, false)
  assert.equal(recovered.churches[0].destinations[0].state, 'live')
})

test('a healthy Sunday search can still confirm a service when the uploads playlist fails', async () => {
  const s = setup()
  s.failedPlaylist = houston
  s.time = Date.parse('2026-12-13T15:45:00Z')
  s.search[houston] = [candidate(houston, 'church-0001')]
  const first = await s.read()
  assert.equal(first.youTubeError, true)
  assert.equal(first.broadcasts.length, 1)
  assert.equal(first.churches[0].destinations[0].state, 'live')
  s.time += 60_000
  s.videos = []
  assert.deepEqual(await s.read(), { ...directory, configured: true, youTubeError: true })
})

test('failed channel identity resolution leaves a healthy church available', async () => {
  const s = setup()
  s.failedChannel = central
  const page = await s.read()
  assert.equal(page.youTubeError, true)
  assert.equal(page.broadcasts.length, 0)
  assert.equal(page.churches[0].destinations[0].state, 'live')
  assert.equal(s.calls.at(-1).url.searchParams.get('id'), 'church-0001')
})

test('a failed shared cache preserves fresh playlist results without disclosing provider errors', async () => {
  const s = setup(async () => { throw new Error(config.LIVE_YOUTUBE_API_KEY) })
  s.time = Date.parse('2026-12-13T15:45:00Z')
  const page = await s.read()
  assert.equal(page.youTubeError, true)
  assert.equal(page.broadcasts.length, 1)
  assert.equal(page.churches[0].destinations[0].state, 'live')
  assert.equal(JSON.stringify(page).includes(config.LIVE_YOUTUBE_API_KEY), false)
})
