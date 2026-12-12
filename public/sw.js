// Navigation always goes to the server. An offline screen cannot replay a stale
// live badge, a private invitation or a personalized directory response.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.mode !== 'navigate' || request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  event.respondWith(fetch(request).catch(() => new Response(`<!doctype html>
    <html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mi Iglesia · Sin conexión</title>
    <style>body{margin:0 auto;padding:15vh 24px;max-width:28rem;color:#142941;background:#eef5ff;font:1.25rem/1.5 system-ui}
    a{display:inline-block;color:white;background:#205583;border-radius:16px;text-decoration:none;padding:14px 24px}</style>
    <h1>Sin conexión</h1><p>Conéctate a internet para ver las transmisiones de Mi Iglesia.</p>
    <a href="">Volver a intentar</a></html>`, {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  })))
})

self.addEventListener('push', event => {
  if (!event.data) return
  const { name, church, expiresAt, tag } = event.data.json()
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) return
  event.waitUntil(self.registration.showNotification('Mi Iglesia · En vivo', {
    body: name ? `${name} está transmitiendo. Toca para ver.` : 'Hay varias transmisiones en vivo. Toca para elegir una.',
    lang: 'es',
    icon: '/icons/icon-192.png',
    tag: `mi-iglesia-${tag}`,
    data: { church },
  }))
})

self.addEventListener('notificationclick', event => {
  event.notification.close()
  const church = event.notification.data?.church
  const path = typeof church === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(church)
    ? '/?iglesia=' + church : '/?vista=ver'
  event.waitUntil(self.clients.openWindow(new URL(path, self.location.origin).href))
})
