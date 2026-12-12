import 'server-only'
import { addConfirmedServices, confirmationsEnabled } from './confirmed-services.mjs'
import { augmentDirectory } from './live-providers.mjs'
import { discoverYouTube } from './youtube-discovery.mjs'
import { pilotDirectory } from './pilot-directory.mjs'

export async function loadDirectory() {
  const directory = await readDirectory()
  if (directory.unavailable) return directory
  const withChannels = directory.configured ? directory : await discoverYouTube(directory)
  const verified = await augmentDirectory(withChannels)
  if (!confirmationsEnabled()) return verified
  const results = await addConfirmedServices(verified)
  return { ...results, confirmations: true }
}

async function readDirectory() {
  const base = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_PUBLISHABLE_KEY
  if (!base && !key) return { ...pilotDirectory, configured: false, unavailable: false }
  try {
    if (!base || !key) throw new Error('Incomplete directory configuration')
    const url = new URL('/rest/v1/rpc/mi_iglesia_directory', base)
    if (url.protocol !== 'https:' && url.hostname !== '127.0.0.1' && url.hostname !== 'localhost') {
      throw new Error('The directory requires HTTPS')
    }
    const reply = await fetch(url, {
      method: 'POST',
      headers: { apikey: key, 'Content-Type': 'application/json' },
      body: '{}',
      cache: 'no-store',
      signal: AbortSignal.timeout(4500),
    })
    if (!reply.ok) throw new Error(`Directory HTTP ${reply.status}`)
    const data = await reply.json()
    if (!Array.isArray(data.churches) || !Array.isArray(data.broadcasts)) throw new Error('Invalid directory response')
    return { churches: data.churches, broadcasts: data.broadcasts, supabase: true, configured: true, unavailable: false }
  } catch {
    console.error('Mi Iglesia directory could not be loaded')
    return { churches: [], broadcasts: [], supabase: true, configured: true, unavailable: true }
  }
}
