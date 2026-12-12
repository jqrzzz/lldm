import { pushConfig, removeSubscription, saveSubscription, validSubscription, withPushDatabase } from '../../../lib/push.mjs'

export const dynamic = 'force-dynamic'

function respond(data, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } })
}

export function GET() {
  return respond({ publicKey: pushConfig()?.publicKey ?? null })
}

async function readInput(request) {
  const reader = request.body?.getReader()
  if (!reader) return null
  const chunks = []
  let size = 0
  while (true) {
    const { value, done } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > 8192) {
      await reader.cancel()
      return null
    }
    chunks.push(value)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

async function change(request) {
  const site = request.headers.get('sec-fetch-site')
  // Next may rewrite the request URL to its local listener behind a reverse
  // proxy. The browser's Host header still names the public application.
  const host = request.headers.get('host') ?? new URL(request.url).host
  const origin = request.headers.get('origin')
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host)
  if ((site && site !== 'same-origin') || (origin !== `https://${host}` && !(local && origin === `http://${host}`))) {
    return respond({ ok: false }, 403)
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return respond({ ok: false }, 415)
  }
  const { subscription, church } = await readInput(request).catch(() => null) ?? {}
  if (!validSubscription(subscription)) return respond({ ok: false }, 400)
  const remove = request.method === 'DELETE'
  if (!remove) {
    const expires = subscription.expirationTime
    if (expires != null && (!Number.isFinite(expires) || expires <= Date.now() || expires > 8.64e15)) return respond({ ok: false }, 400)
    if (church !== null && (typeof church !== 'string' || church.length > 200 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(church))) {
      return respond({ ok: false }, 400)
    }
  }
  if (!process.env.ALERT_DATABASE_URL || (!remove && !pushConfig())) return respond({ ok: false }, 503)
  try {
    const ok = await withPushDatabase(async db => {
      if (!remove) return saveSubscription(db, subscription, church)
      await removeSubscription(db, subscription)
      return true
    })
    return respond({ ok }, ok ? 200 : 409)
  } catch {
    return respond({ ok: false }, 503)
  }
}

export const POST = change
export const DELETE = change
