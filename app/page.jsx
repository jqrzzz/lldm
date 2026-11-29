import { MiIglesia } from '../components/mi-iglesia'
import { loadDirectory } from '../lib/directory.mjs'

export const dynamic = 'force-dynamic'

export default async function Home() {
  return <MiIglesia directory={await loadDirectory()} />
}
