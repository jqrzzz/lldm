import { createECDH, ECDH, createHash, timingSafeEqual } from 'node:crypto'
import pg from 'pg'
import { sendNotification } from 'web-push'
import { liveNow, rankedWatchLinks } from './viewer.mjs'

export function pushConfig(env = process.env) {
  const { ALERT_DATABASE_URL, CRON_SECRET, VAPID_SUBJECT: subject, VAPID_PUBLIC_KEY: publicKey, VAPID_PRIVATE_KEY: privateKey } = env
  if (!ALERT_DATABASE_URL || !CRON_SECRET || !publicKey || !privateKey || !subject || !/^[\w-]{43}$/.test(privateKey)) return null
  try {
    if (!['mailto:', 'https:'].includes(new URL(subject).protocol)) return null
    const curve = createECDH('prime256v1')
    curve.setPrivateKey(Buffer.from(privateKey, 'base64url'))
    if (curve.getPublicKey().toString('base64url') !== publicKey) return null
    return { publicKey, privateKey, subject }
  } catch {
    return null
  }
}

export function authorizedCron(header, secret = process.env.CRON_SECRET) {
  if (!secret || !header) return false
  const expected = Buffer.from(`Bearer ${secret}`)
  const actual = Buffer.from(header)
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

// A subscription URL is untrusted browser input. Only allow recognized push
// services, with their normal endpoint paths. web-push doesn't follow redirects.
function trustedEndpoint(endpoint) {
  if (typeof endpoint !== 'string' || endpoint.length > 2048) return false
  const url = new URL(endpoint)
  if (url.href !== endpoint || url.protocol !== 'https:' || url.port || url.username || url.password || url.hash) return false
  if (url.hostname === 'fcm.googleapis.com') return /^\/(fcm\/send|wp)\/.+/.test(url.pathname)
  if (url.hostname === 'updates.push.services.mozilla.com') return /^\/wpush\/v\d+\/.+/.test(url.pathname)
  if (url.hostname === 'web.push.apple.com') return url.pathname.length > 1
  return /^[a-z0-9-]+\.notify\.windows\.com$/.test(url.hostname) && url.pathname === '/w/' && url.searchParams.has('token')
}

export function validSubscription(subscription) {
  try {
    if (!trustedEndpoint(subscription?.endpoint)) return false
    const { auth, p256dh } = subscription.keys
    if (typeof auth !== 'string' || !/^[\w-]{22}$/.test(auth) ||
        typeof p256dh !== 'string' || !/^[\w-]{87}$/.test(p256dh)) return false
    const point = ECDH.convertKey(Buffer.from(p256dh, 'base64url'), 'prime256v1')
    return point.toString('base64url') === p256dh && Buffer.from(auth, 'base64url').toString('base64url') === auth
  } catch {
    return false
  }
}

export async function withPushDatabase(task) {
  const db = new pg.Client({
    connectionString: process.env.ALERT_DATABASE_URL,
    connectionTimeoutMillis: 5000,
    statement_timeout: 8000,
  })
  db.on('error', () => console.error('Alert database connection interrupted.'))
  try {
    await db.connect()
    return await task(db)
  } finally {
    await db.end()
  }
}

export async function saveSubscription(db, { endpoint, keys, expirationTime }, church) {
  const result = await db.query(`
    insert into mi_iglesia_alerts.subscriptions as s (endpoint, p256dh, auth, church, expires_at)
    values ($1, $2, $3, $4, $5)
    on conflict (endpoint) do update set church = excluded.church, expires_at = excluded.expires_at
    where s.p256dh = excluded.p256dh and s.auth = excluded.auth
    returning id`, [endpoint, keys.p256dh, keys.auth, church, expirationTime == null ? null : new Date(expirationTime)])
  return result.rows.length === 1
}

export async function removeSubscription(db, { endpoint, keys }) {
  await db.query(`delete from mi_iglesia_alerts.subscriptions
    where endpoint = $1 and p256dh = $2 and auth = $3`, [endpoint, keys.p256dh, keys.auth])
}

// A renewed live_until never generates another alert for a continuous service.
export function liveEvents(directory, now = Date.now()) {
  const events = new Map()
  function add(link, church, name) {
    if (!link || !liveNow(link, now) || typeof link.url !== 'string' || !link.url.startsWith('https://')) return
    const id = createHash('sha256').update(JSON.stringify([church, link.url])).digest('base64url')
    events.set(id, { id, church, name, until: link.live_until })
  }
  for (const church of directory.churches) {
    if (!church.demoLive) add(rankedWatchLinks(church.destinations, now)[0], church.slug, church.name)
  }
  for (const link of rankedWatchLinks(directory.broadcasts, now)) add(link, null, link.publisher)
  return events
}

const eventRows = `select * from jsonb_to_recordset($1::jsonb)
  as item(id text, church text, until timestamptz) where until > now()`

// Claim a bounded batch of devices atomically. Collapse simultaneous services
// into one notification per device, including for subscribers to all churches.
async function claim(db, events) {
  await db.query('delete from mi_iglesia_alerts.subscriptions where expires_at <= now()')
  await db.query("delete from mi_iglesia_alerts.deliveries where live_until < now() - interval '3 minutes'")
  if (!events.size) return []
  const data = JSON.stringify([...events.values()])
  await db.query(`update mi_iglesia_alerts.deliveries d set live_until = e.until
    from (${eventRows}) e where d.event_key = e.id and d.live_until < e.until`, [data])
  const { rows } = await db.query(`
    with events as (${eventRows}), pending as (
      select s.* from mi_iglesia_alerts.subscriptions s
      where exists (
        select 1 from events e left join mi_iglesia_alerts.deliveries d
          on d.event_key = e.id and d.subscription_id = s.id
        where (s.church is null or s.church = e.church)
          and (d.event_key is null or (not d.sent and d.retry_at <= now()))
      )
      order by s.id limit 48 for update skip locked
    ), claimed as (
      insert into mi_iglesia_alerts.deliveries as d (subscription_id, event_key, live_until)
      select p.id, e.id, e.until from pending p join events e on p.church is null or p.church = e.church
      on conflict (subscription_id, event_key) do update set retry_at = excluded.retry_at
      where not d.sent and d.retry_at <= now()
      returning subscription_id, event_key
    )
    select p.*, array(select c.event_key from claimed c where c.subscription_id = p.id) as ids
    from pending p`, [data])
  return rows
}

export async function dispatchAlerts(db, directory, vapidDetails, notify = sendNotification) {
  const events = liveEvents(directory)
  const pending = await claim(db, events)
  const counts = { sent: 0, removed: 0, failed: 0 }
  async function deliver({ id, endpoint, p256dh, auth, ids }) {
    const subscription = { endpoint, keys: { p256dh, auth } }
    const current = ids.map(key => events.get(key)).filter(event => Date.parse(event.until) > Date.now() + 1000)
    if (!current.length || !validSubscription(subscription)) return
    const expiresAt = Math.min(...current.map(event => Date.parse(event.until)))
    const single = current.length === 1 ? current[0] : null
    const payload = {
      name: single ? (single.name || 'Una iglesia').slice(0, 100) : null,
      church: single?.church ?? null,
      expiresAt,
      tag: single?.id ?? 'services',
    }
    try {
      await notify(subscription, JSON.stringify(payload), {
        vapidDetails, urgency: 'high', timeout: 5000,
        TTL: Math.min(90, Math.floor((expiresAt - Date.now()) / 1000)),
      })
    } catch (error) {
      if ([404, 410].includes(error.statusCode)) {
        await db.query('delete from mi_iglesia_alerts.subscriptions where id = $1', [id])
        counts.removed++
      } else {
        if ([429, 503].includes(error.statusCode)) {
          const retry = error.headers?.['retry-after']
          const until = /^\d+$/.test(retry) ? Date.now() + Number(retry) * 1000 : Date.parse(retry)
          const retryAt = Number.isFinite(until) && until < 8.64e15 ? until : Date.now() + 120000
          await db.query(`update mi_iglesia_alerts.deliveries set retry_at = greatest(retry_at, $3)
            where subscription_id = $1 and event_key = any($2::text[])`, [id, ids, new Date(retryAt)])
        }
        counts.failed++
      }
      return
    }
    await db.query(`update mi_iglesia_alerts.deliveries set sent = true
      where subscription_id = $1 and event_key = any($2::text[])`, [id, current.map(event => event.id)])
    counts.sent++
  }
  for (let i = 0; i < pending.length; i += 8) {
    await Promise.all(pending.slice(i, i + 8).map(deliver))
  }
  return counts
}
