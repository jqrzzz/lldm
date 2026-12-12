import '@fontsource-variable/dm-sans'
import '@fontsource-variable/plus-jakarta-sans'
import './mi-iglesia.css'
import '../components/services.css'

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
