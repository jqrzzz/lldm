import { test } from 'node:test'
import assert from 'node:assert/strict'
import { confirmationsEnabled, createConfirmedServices, updateFeed } from '../lib/confirmed-services.mjs'
import { publishService } from '../scripts/confirm-service.mjs'
import { liveNow } from '../lib/viewer.mjs'

const now = Date.parse('2026-12-12T13:00:00Z')
const env = { VERCEL: '1', VERCEL_ENV: 'production', VERCEL_GIT_REPO_OWNER: 'jqrzzz', VERCEL_GIT_REPO_SLUG: 'lldm' }
const directory = {
  churches: [{ slug: 'national-city', destinations: [] }], broadcasts: [], configured: false, unavailable: false,
}
const youtube = { iglesia: 'national-city', accion: 'confirmar', confirmado: 'true', enlace: 'https://youtu.be/ABCDEFGHIJK' }
const facebook = { ...youtube, iglesia: 'central', enlace: 'https://www.facebook.com/Example.Page/videos/1234567890/' }
const first = updateFeed(directory, null, youtube, now, now)
const both = updateFeed(directory, first, facebook, now, now)

test('manual confirmations support multiple locations, renewal and immediate removal without touching the snapshot', async () => {
  const read = createConfirmedServices({ request: async () => Response.json(both), now: () => now })
  const result = await read(directory, env)
  const [link] = result.churches[0].destinations
  assert.equal(link.url, 'https://www.youtube.com/watch?v=ABCDEFGHIJK')
  assert.equal(link.confirmation, 'host')
  assert.equal(link.source, 'github')
  assert.equal(link.kind, 'watch')
  assert.equal(link.confirmed_at, new Date(now).toISOString())
  assert.equal(liveNow(link, now), true)
  assert.equal(liveNow(link, now + 25 * 60_000), false)
  assert.equal(result.broadcasts[0].url, facebook.enlace)
  assert.equal(result.broadcasts[0].publisher, 'La Luz del Mundo')
  assert.equal(result.configured, false)
  assert.deepEqual(directory.churches[0].destinations, [])
  const renewed = updateFeed(directory, both, youtube, now + 120_000, now + 120_000)
  assert.equal(renewed.services.length, 2)
  const ended = updateFeed(directory, renewed, { accion: 'finalizar', iglesia: 'central' }, now + 120_000, now + 120_000)
  assert.deepEqual(ended.services, [{ ...first.services[0], confirmed_at: new Date(now + 120_000).toISOString() }])
})

test('approval, known locations and credential-free direct watch links are mandatory at write and read time', async () => {
  for (const patch of [{ iglesia: 'unknown' }, { confirmado: false }, { accion: 'arbitrary' }]) {
    assert.throws(() => updateFeed(directory, null, { ...youtube, ...patch }, now, now))
  }
  assert.throws(() => updateFeed(directory, first, { ...youtube, iglesia: 'central' }, now, now))
  for (const enlace of [
    'https://zoom.us/j/123456789', 'http://youtu.be/ABCDEFGHIJK', 'https://www.youtube.com/@channel/live',
    'https://www.youtube.com/redirect?v=ABCDEFGHIJK', youtube.enlace + '?si=secret', youtube.enlace + '#secret',
    'https://youtu.be@evil.test/ABCDEFGHIJK', 'https://facebook.com/../videos/12345/',
    'https://facebook.com/profile', facebook.enlace + '?access_token=secret', 'javascript:alert(1)',
  ]) {
    assert.throws(() => updateFeed(directory, null, { ...youtube, enlace }, now, now))
    const row = { ...first.services[0], url: enlace }
    const read = createConfirmedServices({ now: () => now, request: async () => Response.json({ ...first, services: [row] }) })
    assert.deepEqual(await read(directory, env), { ...directory, confirmationError: true })
  }
})

test('a known recording cannot go live again by changing its URL format or moving it to a church', async () => {
  const archived = { ...directory, broadcasts: [{ state: 'ended', url: 'https://www.facebook.com/reel/1234567890/' }] }
  assert.throws(() => updateFeed(archived, null, { ...facebook, iglesia: 'national-city' }, now, now))
  const read = createConfirmedServices({ now: () => now, request: async () => Response.json(both) })
  assert.equal((await read(archived, env)).broadcasts, archived.broadcasts)
  const live = { ...directory, broadcasts: [{ state: 'live', url: 'https://www.youtube.com/live/ABCDEFGHIJK' }] }
  assert.equal((await read(live, env)).churches[0], live.churches[0])
})

test('only this Vercel site reads the public feed and never extends stale confirmations on a cache hit', async () => {
  let time = now
  const calls = []
  const almostExpired = updateFeed(directory, null, youtube, now - 1_499_000, now - 1_499_000)
  const read = createConfirmedServices({ now: () => time, request: async (url, options) => {
    calls.push({ url, options })
    return Response.json(almostExpired)
  } })
  assert.equal(confirmationsEnabled({ ...env, VERCEL_ENV: 'preview' }), true)
  for (const patch of [{ VERCEL: '' }, { VERCEL_ENV: 'development' }, { VERCEL_GIT_REPO_OWNER: 'fork' }, { VERCEL_GIT_REPO_SLUG: 'another' }]) {
    assert.equal(await read(directory, { ...env, ...patch }), directory)
  }
  assert.equal(calls.length, 0)
  await Promise.all([read(directory, env), read(directory, env)])
  assert.equal(calls.length, 1)
  assert.match(calls[0].url, /^https:\/\/raw\.githubusercontent\.com\/jqrzzz\/lldm\/refs\/tags\/mi-iglesia-en-vivo\/servicios\.json\?t=\d+$/)
  assert.equal(calls[0].options.headers, undefined)
  assert.equal(calls[0].options.redirect, 'error')
  time += 1000
  assert.equal(await read(directory, env), directory)
  assert.equal(calls.length, 1)
  time += 30_000
  assert.equal(await read(directory, env), directory)
  assert.notEqual(calls[0].url, calls[1].url)
})

test('an absent tag, bad JSON, an unavailable source, a future timestamp and a failed refresh all fail closed', async () => {
  let time = now
  const replies = [
    Response.json(first), new Response('', { status: 404 }), new Response('<html>'), Response.json({}),
    new Response('', { status: 502 }),
    Response.json({ ...first, services: [{ ...first.services[0], confirmed_at: '2099-01-01T01:00:00.000Z' }] }),
  ]
  const read = createConfirmedServices({ now: () => time, request: async () => {
    if (!replies.length) throw new Error('offline')
    return replies.shift()
  } })
  assert.notEqual(await read(directory, env), directory)
  for (const failed of [false, true, true, true, false, true]) {
    time += 30_000
    assert.deepEqual(await read(directory, env), failed ? { ...directory, confirmationError: true } : directory)
  }
})

const actions = {
  GITHUB_REPOSITORY: 'jqrzzz/lldm', GITHUB_REF: 'refs/heads/main', GITHUB_EVENT_NAME: 'workflow_dispatch',
  GITHUB_RUN_ATTEMPT: '1', GITHUB_ACTOR: 'organizer', GITHUB_TOKEN: 'mock-token', GITHUB_RUN_ID: '123',
}
const run = {
  actor: { login: 'organizer' }, head_branch: 'main', event: 'workflow_dispatch', run_attempt: 1,
  created_at: new Date(now - 3000).toISOString(),
}

test('workflow rejects other branches, reruns, read-only users and delayed dispatches before writing', async () => {
  const mock = async (url, options) => {
    assert.equal(options.method, 'GET')
    return Response.json(url.endsWith('/permission') ? { permission: 'write' } : run)
  }
  for (const patch of [{ GITHUB_REF: 'refs/heads/other' }, { GITHUB_RUN_ATTEMPT: '2' }, { GITHUB_REPOSITORY: 'fork/lldm' }]) {
    await assert.rejects(publishService({ ...actions, ...patch }, youtube, mock, now), /manual/)
  }
  await assert.rejects(publishService(actions, youtube, async () => Response.json({ permission: 'read' }), now), /escritura/)
  await assert.rejects(publishService(actions, youtube, mock, now + 300_000), /reciente/)
})

test('the workflow writes only a data tree and a dedicated tag, preserving history and refusing a forced update', async () => {
  const sha = 'a'.repeat(40)
  const writes = []
  const mock = async (url, options) => {
    const path = url.replace('https://api.github.com/repos/jqrzzz/lldm/', '')
    assert.equal(options.headers.Authorization, 'Bearer mock-token')
    if (path.endsWith('/permission')) return Response.json({ permission: 'admin' })
    if (path === 'actions/runs/123') return Response.json(run)
    if (path === 'git/ref/tags/mi-iglesia-en-vivo') {
      return writes.length ? Response.json({ object: { type: 'commit', sha } }) : new Response('', { status: 404 })
    }
    if (path === 'contents/servicios.json?ref=' + sha) return Response.json({
      type: 'file', encoding: 'base64', content: Buffer.from(writes[0].data.tree[0].content).toString('base64'),
    })
    writes.push({ path, method: options.method, data: JSON.parse(options.body) })
    return Response.json({ sha })
  }
  await publishService(actions, youtube, mock, now)
  await publishService(actions, { accion: 'finalizar', iglesia: youtube.iglesia }, mock, now)
  assert.deepEqual(writes.map(w => w.path), ['git/trees', 'git/commits', 'git/refs', 'git/trees', 'git/commits', 'git/refs/tags/mi-iglesia-en-vivo'])
  assert.equal(writes[0].data.tree[0].path, 'servicios.json')
  assert.equal(JSON.parse(writes[0].data.tree[0].content).services[0].confirmed_at, run.created_at)
  assert.deepEqual(writes[1].data.parents, [])
  assert.equal(writes[2].data.ref, 'refs/tags/mi-iglesia-en-vivo')
  assert.deepEqual(JSON.parse(writes[3].data.tree[0].content).services, [])
  assert.deepEqual(writes[4].data.parents, [sha])
  assert.equal(writes[5].method, 'PATCH')
  assert.equal(writes[5].data.force, false)
  assert.doesNotMatch(JSON.stringify(writes), /mock-token/)
})
