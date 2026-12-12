export default function manifest() {
  return {
    id: '/',
    name: 'Mi Iglesia · La Luz del Mundo',
    short_name: 'Mi Iglesia',
    description: 'Encuentra tu iglesia y abre tus reuniones de Zoom y transmisiones.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#f6f8fc',
    theme_color: '#ffffff',
    lang: 'es',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    ],
    shortcuts: [
      { name: 'Transmisiones', url: '/?vista=ver' },
      { name: 'Horarios del domingo', url: '/?vista=horarios' },
      { name: 'Mapa de iglesias', url: '/?vista=mapa' },
    ],
  }
}
