import { loadDirectory } from '../../../../lib/directory.mjs'
import { authorizedCron, dispatchAlerts, pushConfig, withPushDatabase } from '../../../../lib/push.mjs'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function GET(request) {
  if (!authorizedCron(request.headers.get('authorization'))) {
    return Response.json({ ok: false }, { status: 401 })
  }
  const config = pushConfig()
  if (!config) return Response.json({ ok: false }, { status: 503 })
  try {
    const directory = await loadDirectory()
    if (directory.unavailable) return Response.json({ ok: false }, { status: 503 })
    const counts = await withPushDatabase(db => dispatchAlerts(db, directory, config))
    return Response.json(counts, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return Response.json({ ok: false }, { status: 503 })
  }
}

export const POST = GET
