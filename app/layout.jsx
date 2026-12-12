import '@fontsource-variable/geist'
import '@fontsource/instrument-serif/latin-400.css'
import './mi-iglesia.css'

export const metadata = {
  icons: { apple: '/icons/icon-192.png' },
  appleWebApp: { capable: true, title: 'Mi Iglesia', statusBarStyle: 'default' },
  title: 'Mi Iglesia',
  description: 'Directorio independiente de congregaciones y transmisiones públicas.',
}

export const viewport = { themeColor: '#ffffff', viewportFit: 'cover' }

export default function Layout({ children }) {
  return <html lang="es"><body>{children}</body></html>
}
