// The operator and the public reader share the same allowlist and expiry rules.
// Only the writer has GitHub credentials. Never fetch an operator-supplied URL.
export const feedTag = 'mi-iglesia-en-vivo'
export const feedFile = 'servicios.json'
const format = 'mi-iglesia/1'
const lifetime = 25 * 60_000
const limit = 100

function watchTarget(url) {
  if (typeof url !== 'string' || url.length > 200) return
  const youtube = /^https:\/\/(?:(?:www\.)?youtube\.com\/(?:watch\?v=|live\/)|youtu\.be\/)([\w-]{11})$/.exec(url)
  if (youtube) return { provider: 'youtube', id: youtube[1], url: `https://www.youtube.com/watch?v=${youtube[1]}` }
  const facebook = /^https:\/\/(?:www\.)?facebook\.com\/([a-zA-Z0-9]+(?:\.[a-zA-Z0-9]+)*)\/videos\/([1-9]\d{0,23})\/?$/.exec(url)
  if (facebook) return { provider: 'facebook', id: facebook[2], url: `https://www.facebook.com/${facebook[1]}/videos/${facebook[2]}/` }
}

// Older Facebook recordings also use reels, watch links and titled permalinks.
// Match by video ID even if a different form of the link was submitted.
function identity(url) {
  const link = watchTarget(url)
  if (link) return `${link.provider}-${link.id}`
  const video = /^https:\/\/(?:www\.)?facebook\.com\/(?:reel\/|watch\/?\?v=|[^/]+\/videos\/(?:[^/]+\/)?)(\d+)(?:[/?&#]|$)/.exec(url)
  if (video) return `facebook-${video[1]}`
}

function eligible(directory) {
  const slugs = new Set(['central', ...directory.churches.map(church => church.slug)])
  const blocked = new Set()
  for (const link of [...directory.broadcasts, ...directory.churches.flatMap(church => church.destinations ?? [])]) {
    if (link.state === 'ended' || link.state === 'live') blocked.add(identity(link.url))
  }
  return ({ slug, url }) => slugs.has(slug) && watchTarget(url) && !blocked.has(identity(url))
}

function validServices(feed, now) {
  if (feed?.format !== format || !Array.isArray(feed.services) || feed.services.length > limit) {
    throw new Error('Formato de servicios desconocido.')
  }
  return feed.services.flatMap(entry => {
    const target = watchTarget(entry?.url)
    const start = Date.parse(entry?.confirmed_at)
    if (!target || typeof entry.slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.slug) ||
        !Number.isFinite(start) || new Date(start).toISOString() !== entry.confirmed_at) {
      throw new Error('Confirmación inválida.')
    }
    if (start > now || now >= start + lifetime) return []
    return [{ slug: entry.slug, url: target.url, confirmed_at: entry.confirmed_at }]
  })
}

// Dispatch time comes from GitHub, never the form or the workflow start time.
export function updateFeed(directory, feed, input, dispatched, now) {
  const services = feed === null ? [] : validServices(feed, now)
  const slug = input.iglesia
  const remaining = services.filter(item => item.slug !== slug)
  if (input.accion === 'finalizar') {
    if (remaining.length === services.length) throw new Error('No hay un servicio activo con ese identificador.')
  } else {
    if (input.accion !== 'confirmar' || ![true, 'true'].includes(input.confirmado)) {
      throw new Error('Confirma que el servicio es público y está en vivo.')
    }
    const target = watchTarget(input.enlace)
    if (!target || !eligible(directory)({ slug, url: target.url })) {
      throw new Error('Revisa la iglesia y el enlace público. No se admiten grabaciones.')
    }
    if (remaining.length >= limit || remaining.some(item => identity(item.url) === identity(target.url))) {
      throw new Error('El video ya figura en otra iglesia o se alcanzó el límite.')
    }
    remaining.push({ slug, url: target.url, confirmed_at: new Date(dispatched).toISOString() })
  }
  return { format, services: remaining }
}

function attach(directory, feed, now) {
  const services = validServices(feed, now)
  if (!services.length) return directory
  const allowed = eligible(directory)
  const links = new Map()
  const ids = new Set()
  for (const entry of services) {
    const { slug, url, confirmed_at } = entry
    const id = identity(url)
    if (links.has(slug) || ids.has(id) || !allowed(entry)) continue
    ids.add(id)
    links.set(slug, {
      id: `confirmed-${id}`, url, provider: watchTarget(url).provider, kind: 'watch', state: 'live',
      confirmation: 'host', source: 'github', confirmed_at,
      live_until: new Date(Date.parse(confirmed_at) + lifetime).toISOString(),
      ...(slug === 'central' ? { publisher: 'La Luz del Mundo' } : {}),
    })
  }
  if (!links.size) return directory
  const add = (slug, list = []) => {
    const link = links.get(slug)
    return link ? [...list.filter(item => identity(item.url) !== identity(link.url)), link] : list
  }
  return {
    ...directory,
    broadcasts: add('central', directory.broadcasts),
    churches: directory.churches.map(church => links.has(church.slug)
      ? { ...church, destinations: add(church.slug, church.destinations) } : church),
  }
}

export function confirmationsEnabled(env = process.env) {
  return env.VERCEL === '1' && ['preview', 'production'].includes(env.VERCEL_ENV) &&
    env.VERCEL_GIT_REPO_OWNER === 'jqrzzz' && env.VERCEL_GIT_REPO_SLUG === 'lldm'
}

export function createConfirmedServices({ request = fetch, now = Date.now } = {}) {
  let bucket, pending
  async function read(period) {
    const url = `https://raw.githubusercontent.com/jqrzzz/lldm/refs/tags/${feedTag}/${feedFile}?t=${period}`
    const response = await request(url, {
      cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(1500),
    })
    if (response.status === 404) return { format, services: [] }
    if (!response.ok || Number(response.headers.get('content-length')) > 65536) return
    const body = await response.text()
    if (body.length <= 65536) return JSON.parse(body)
  }

  return async function addConfirmedServices(directory, env = process.env) {
    if (directory.unavailable || !confirmationsEnabled(env)) return directory
    // Share the request between visitors and recheck expiry even on cache hits.
    const period = Math.floor(now() / 30_000)
    if (period !== bucket) {
      bucket = period
      pending = read(period).catch(() => null)
    }
    try {
      return attach(directory, await pending, now())
    } catch {
      return { ...directory, confirmationError: true }
    }
  }
}

export const addConfirmedServices = createConfirmedServices()
