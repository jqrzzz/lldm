import { test } from 'node:test'
import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { runInNewContext } from 'node:vm'
import { PGlite } from '@electric-sql/pglite'
import { generateRequestDetails, generateVAPIDKeys } from 'web-push'
import {
  authorizedCron, dispatchAlerts, liveEvents, pushConfig, removeSubscription, saveSubscription, validSubscription,
} from '../lib/push.mjs'

const vapid = { ...generateVAPIDKeys(), subject: 'mailto:example@example.org' }

function subscription(id = 'abc') {
  return {
    endpoint: 'https://fcm.googleapis.com/fcm/send/' + id,
    keys: { auth: randomBytes(16).toString('base64url'), p256dh: generateVAPIDKeys().publicKey },
  }
}

function event(offset = 90000) {
  return { kind: 'watch', state: 'live', live_until: new Date(Date.now() + offset).toISOString(), url: 'https://example.org/live' }
}

test('Web Push only accepts recognized HTTPS endpoints and authentic browser key formats', () => {
  const sample = subscription()
  for (const endpoint of [
    sample.endpoint, 'https://fcm.googleapis.com/wp/abc', 'https://web.push.apple.com/abc',
    'https://updates.push.services.mozilla.com/wpush/v2/abc', 'https://wns2-abc.notify.windows.com/w/?token=xyz',
  ]) assert.equal(validSubscription({ ...sample, endpoint }), true)
  for (const endpoint of [
    null, 1, 'nourl', 'http://fcm.googleapis.com/fcm/send/abc', 'https://fcm.googleapis.com/v1/messages',
    'https://127.0.0.1/', 'https://fcm.googleapis.com:8000/fcm/send/abc', 'https://fcm.googleapis.com.evil.example/fcm/send/abc',
    'https://web.push.apple.com@127.0.0.1/', 'https://user:pass@web.push.apple.com/abc', 'https://fake.notify.windows.com.evil/w/?token=a',
  ]) assert.equal(validSubscription({ ...sample, endpoint }), false)
  assert.equal(validSubscription({ ...sample, keys: { ...sample.keys, auth: 'invalid' } }), false)
  assert.equal(validSubscription({ ...sample, keys: { ...sample.keys, p256dh: '0'.repeat(87) } }), false)
  const env = {
    ALERT_DATABASE_URL: 'postgres://localhost/test', CRON_SECRET: 'secret', VAPID_SUBJECT: vapid.subject,
    VAPID_PUBLIC_KEY: vapid.publicKey, VAPID_PRIVATE_KEY: vapid.privateKey,
  }
  assert.deepEqual(pushConfig(env), vapid)
  assert.equal(pushConfig({ ...env, VAPID_PRIVATE_KEY: generateVAPIDKeys().privateKey }), null)
  assert.equal(pushConfig({ ...env, CRON_SECRET: '' }), null)
  assert.equal(authorizedCron('Bearer secret', 'secret'), true)
  assert.equal(authorizedCron('Bearer secret', 'Secret'), false)
  assert.equal(authorizedCron('Bearer ', ''), false)
})

test('only a current public broadcast triggers an alert', () => {
  const inactive = ['unknown', 'ended', 'upcoming'].map(state => ({ ...event(), state }))
  const directory = {
    churches: [{ name: 'Loma', slug: 'loma', destinations: [event(-1), ...inactive] }],
    broadcasts: [{ ...event(), kind: 'official_site' }],
  }
  assert.equal(liveEvents(directory).size, 0)
  directory.churches[0].destinations.push(event())
  assert.equal(liveEvents(directory).size, 1)
  directory.churches[0].demoLive = true
  assert.equal(liveEvents(directory).size, 0)
})

test('private subscriptions, alert grouping, renewal, failed delivery, expiry and removal', async () => {
  const db = new PGlite()
  try {
    await db.exec(await readFile(new URL('../supabase/migrations/20261212000100_push_alerts.sql', import.meta.url), 'utf8'))
    await db.exec('create role anon; set role anon;')
    await assert.rejects(() => db.query('select * from mi_iglesia_alerts.subscriptions'), { code: '42501' })
    await db.exec('reset role; set role mi_iglesia_push')
    const all = subscription('all')
    const local = subscription('local')
    const expired = subscription('expired')
    for (const sub of [all, local, subscription('other'), subscription('gone'), subscription('retry')]) {
      assert.equal(await saveSubscription(db, sub, null), true)
    }
    await saveSubscription(db, { ...expired, expirationTime: Date.now() - 100 }, null)
    assert.equal(await saveSubscription(db, local, 'loma'), true)
    assert.equal(await saveSubscription(db, subscription('local'), null), false)
    await removeSubscription(db, subscription('local'))
    await saveSubscription(db, subscription('unknown'), 'elsewhere')
    const directory = {
      churches: [{ name: 'Loma', slug: 'loma', destinations: [event()] }],
      broadcasts: [{ ...event(), publisher: 'Regional' }],
    }
    const sent = new Map()
    const notify = async (sub, payload, options) => {
      if (sub.endpoint.endsWith('/gone')) throw { statusCode: 410 }
      if (sub.endpoint.endsWith('/retry')) throw { statusCode: 503, headers: { 'retry-after': '600' } }
      const encrypted = generateRequestDetails(sub, payload, options)
      assert.ok(encrypted.headers.Authorization.startsWith('vapid '))
      assert.ok(encrypted.headers.TTL <= 90 && encrypted.headers.TTL > 0)
      assert.ok(!encrypted.body.includes('Loma'))
      sent.set(sub.endpoint, JSON.parse(payload))
    }
    const run = () => dispatchAlerts(db, directory, vapid, notify)
    assert.deepEqual(await run(), { sent: 3, removed: 1, failed: 1 })
    assert.equal(sent.size, 3)
    assert.equal(sent.get(all.endpoint).church, null)
    assert.equal(sent.get(local.endpoint).church, 'loma')
    assert.equal(sent.get(local.endpoint).name, 'Loma')
    assert.ok(!JSON.stringify(sent.get(local.endpoint)).includes('https://'))
    assert.equal((await db.query('select * from mi_iglesia_alerts.subscriptions')).rows.length, 5)
    assert.equal((await db.query("select * from mi_iglesia_alerts.deliveries where retry_at > now() + interval '9 minutes'")).rows.length, 2)
    directory.churches[0].destinations = [event(180000)]
    assert.deepEqual(await run(), { sent: 0, removed: 0, failed: 0 })
    await db.query('update mi_iglesia_alerts.deliveries set retry_at = now()')
    assert.deepEqual(await run(), { sent: 0, removed: 0, failed: 1 })
    await removeSubscription(db, local)
    await db.query("update mi_iglesia_alerts.deliveries set live_until = now() - interval '5 minutes'")
    directory.broadcasts = []
    assert.deepEqual(await run(), { sent: 2, removed: 0, failed: 1 })
  } finally {
    await db.close()
  }
})

test('service worker drops stale alerts and only opens internal routes', async () => {
  const handlers = {}
  const seen = []
  const opened = []
  const self = {
    addEventListener: (key, handler) => { handlers[key] = handler },
    location: { origin: 'https://example.org' },
    registration: { showNotification: async (title, { data }) => seen.push(data) },
    clients: { openWindow: async url => opened.push(url) },
  }
  runInNewContext(await readFile(new URL('../public/sw.js', import.meta.url), 'utf8'), { self, URL })
  const push = expiresAt => handlers.push({ data: { json: () => ({ name: 'Loma', church: 'loma', expiresAt }) }, waitUntil() {} })
  push(Date.now() - 1)
  assert.equal(seen.length, 0)
  push(Date.now() + 5000)
  assert.equal(seen.length, 1)
  const click = data => handlers.notificationclick({ notification: { data, close() {} }, waitUntil() {} })
  click(seen[0])
  click({ church: 'https://attacker.example' })
  assert.deepEqual(opened, ['https://example.org/?iglesia=loma', 'https://example.org/?vista=ver'])
})

test('offline mode provides a retry screen without caching private or live responses', async () => {
  const handlers = {}
  const self = {
    addEventListener: (key, handler) => { handlers[key] = handler },
    location: { origin: 'https://example.org' },
  }
  const fetch = () => Promise.reject(new Error('offline'))
  runInNewContext(await readFile(new URL('../public/sw.js', import.meta.url), 'utf8'), { self, URL, fetch, Response })
  let response
  const visit = request => handlers.fetch({ request, respondWith: result => { response = result } })
  visit({ method: 'POST', url: 'https://example.org/api/alerts' })
  visit({ mode: 'navigate', method: 'GET', url: 'https://zoom.us/j/123456789' })
  assert.equal(response, undefined)
  visit({ mode: 'navigate', method: 'GET', url: 'https://example.org/?iglesia=loma' })
  const offline = await response
  assert.equal(offline.status, 503)
  assert.equal(offline.headers.get('cache-control'), 'no-store')
  assert.match(await offline.text(), /Volver a intentar/)
})
