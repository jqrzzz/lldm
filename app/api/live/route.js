import { loadDirectory } from '../../../lib/directory.mjs'
import { liveSnapshot, nextExpiry } from '../../../lib/live-snapshot.mjs'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const directory = await loadDirectory()
    if (!directory.unavailable) {
      const snapshot = liveSnapshot(directory)
      // Share checks briefly across visitors, never beyond the first expiry.
      // Each browser must revalidate, even when returning from a background tab.
      const ttl = Math.min(10, Math.floor((nextExpiry(snapshot) - Date.now()) / 1000))
      const cache = snapshot.checkedAt && ttl > 0
        ? `public, max-age=0, s-maxage=${ttl}, must-revalidate` : 'no-store'
      return Response.json(snapshot, { headers: { 'Cache-Control': cache } })
    }
  } catch {
    // A failed upstream check must not look like a successful empty directory.
  }
  return Response.json({ error: true }, { status: 503, headers: { 'Cache-Control': 'no-store' } })
}
