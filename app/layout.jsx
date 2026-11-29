import 'maplibre-gl/dist/maplibre-gl.css'
import './mi-iglesia.css'

export const metadata = {
  title: 'Mi Iglesia',
  description: 'Directorio independiente de congregaciones y transmisiones públicas.',
}

export const viewport = { themeColor: '#e5f3ff' }

export default function Layout({ children }) {
  return <html lang="es"><body>{children}</body></html>
}
