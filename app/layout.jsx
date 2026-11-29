import '@fontsource-variable/manrope'
import '@fontsource/instrument-serif/latin-400.css'
import 'maplibre-gl/dist/maplibre-gl.css'
import './mi-iglesia.css'

export const metadata = {
  title: 'Mi Iglesia',
  description: 'Directorio independiente de congregaciones y transmisiones públicas.',
}

export const viewport = { themeColor: '#edf5ff' }

export default function Layout({ children }) {
  return <html lang="es"><body>{children}</body></html>
}
