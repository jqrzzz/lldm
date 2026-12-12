import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { feedFile, feedTag, updateFeed } from '../lib/confirmed-services.mjs'
import { pilotDirectory } from '../lib/pilot-directory.mjs'

const repository = 'jqrzzz/lldm'

export async function publishService(env, inputs, request, now) {
  if (env.GITHUB_REPOSITORY !== repository || env.GITHUB_REF !== 'refs/heads/main' ||
      env.GITHUB_EVENT_NAME !== 'workflow_dispatch' || env.GITHUB_RUN_ATTEMPT !== '1' ||
      !env.GITHUB_ACTOR || !env.GITHUB_TOKEN || !/^\d+$/.test(env.GITHUB_RUN_ID)) {
    throw new Error('Usa una nueva ejecución manual desde main.')
  }
  const api = async (path, method = 'GET', body) => {
    const result = await request(`https://api.github.com/repos/${repository}/${path}`, {
      method, redirect: 'error', signal: AbortSignal.timeout(10_000),
      headers: {
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })
    if (result.status === 404 && path === `git/ref/tags/${feedTag}`) return null
    if (!result.ok) throw new Error(`GitHub devolvió el código ${result.status}. Comprueba los permisos del repositorio.`)
    return result.json()
  }

  const { permission } = await api(`collaborators/${encodeURIComponent(env.GITHUB_ACTOR)}/permission`)
  if (!['admin', 'maintain', 'write'].includes(permission)) throw new Error('Se requiere acceso de escritura.')
  const run = await api(`actions/runs/${env.GITHUB_RUN_ID}`)
  const dispatched = Date.parse(run.created_at)
  if (run.actor?.login !== env.GITHUB_ACTOR || run.head_branch !== 'main' || run.event !== 'workflow_dispatch' ||
      run.run_attempt !== 1 || !(dispatched <= now && now - dispatched < 300_000)) {
    throw new Error('Confirma el servicio de nuevo desde una ejecución manual reciente.')
  }

  // A lightweight tag points to a data-only history. No application branch is
  // updated or deployed, and an unexpected tag or conflicting update fails.
  const ref = await api(`git/ref/tags/${feedTag}`)
  let previous = null
  const parents = []
  if (ref) {
    const { type, sha } = ref.object
    if (type !== 'commit' || !/^[a-f0-9]{40}$/.test(sha)) throw new Error('Etiqueta inesperada.')
    const file = await api(`contents/${feedFile}?ref=${sha}`)
    if (file.type !== 'file' || file.encoding !== 'base64' || file.size > 65536) throw new Error('Archivo inesperado.')
    previous = JSON.parse(Buffer.from(file.content, 'base64').toString('utf8'))
    if (!previous) throw new Error('Archivo de servicios vacío.')
    parents.push(sha)
  }

  const feed = updateFeed(pilotDirectory, previous, inputs, dispatched, now)
  const tree = await api('git/trees', 'POST', {
    tree: [{ path: feedFile, mode: '100644', type: 'blob', content: JSON.stringify(feed) }],
  })
  const { sha } = await api('git/commits', 'POST', {
    message: 'Actualizar servicios públicos [skip ci]', tree: tree.sha, parents,
  })
  if (ref) await api(`git/refs/tags/${feedTag}`, 'PATCH', { sha, force: false })
  else await api('git/refs', 'POST', { ref: `refs/tags/${feedTag}`, sha })
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const event = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, 'utf8'))
  await publishService(process.env, event.inputs, fetch, Date.now())
  console.log('Servicios actualizados. Las confirmaciones vencen a los 25 minutos.')
}
