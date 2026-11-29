'use client'

import { useEffect, useRef, useState } from 'react'
import { LngLatBounds, Map as LibreMap, Marker, setWorkerUrl } from 'maplibre-gl'
import world from 'world-atlas/land-110m.json'
import { feature } from 'topojson-client'
import { Icon } from './icons'

const land = feature(world, world.objects.land)
const center = [-30, 20]
const style = {
  version: 8,
  sources: { land: { type: 'geojson', data: land } },
  layers: [
    { id: 'water', type: 'background', paint: { 'background-color': '#e3f2fc' } },
    { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': '#99bedc', 'fill-outline-color': '#f1f9ff' } },
  ],
}

export default function ChurchMap({ churches, onSelect, favorite }) {
  const container = useRef(null)
  const map = useRef(null)
  const initialFit = useRef(false)
  const select = useRef(onSelect)
  select.current = onSelect
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    let instance
    try {
      // Webpack emits the worker as a same-origin asset alongside the application.
      setWorkerUrl(new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url).href)
      instance = new LibreMap({
        container: container.current, style, center, zoom: 0.65,
        minZoom: 0.5, maxZoom: 16, dragRotate: false,
        pitchWithRotate: false, touchPitch: false, scrollZoom: false, attributionControl: false,
      })
      instance.touchZoomRotate.disableRotation()
      map.current = instance
      instance.on('error', () => setFallback(true))
    } catch {
      instance?.remove()
      instance = null
      setFallback(true)
    }
    return () => {
      instance?.remove()
      map.current = null
      initialFit.current = false
    }
  }, [])

  useEffect(() => {
    if (!map.current || fallback) return
    const points = churches.filter(church => Number.isFinite(church.latitude) && Number.isFinite(church.longitude))
    const markers = points.map(church => {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = church.slug === favorite ? 'map-pin favorite' : 'map-pin'
      button.setAttribute('aria-label', church.name)
      button.textContent = church.slug === favorite ? '★' : '●'
      button.addEventListener('click', () => select.current(church.slug))
      return new Marker({ element: button, anchor: 'center' }).setLngLat([church.longitude, church.latitude]).addTo(map.current)
    })
    if (!initialFit.current && points.length) {
      const bounds = new LngLatBounds()
      points.forEach(church => bounds.extend([church.longitude, church.latitude]))
      map.current.fitBounds(bounds, { padding: 52, maxZoom: 3.5, duration: 0 })
      initialFit.current = true
    }
    return () => markers.forEach(marker => marker.remove())
  }, [churches, favorite, fallback])

  function zoom(delta) {
    if (map.current) map.current.jumpTo({ zoom: map.current.getZoom() + delta })
  }

  return <div className="map-frame" role="region" aria-label="Mapa de congregaciones">
    <div ref={container} className="map-canvas" hidden={fallback} />
    {fallback ? <div className="map-fallback"><Icon name="globe" /><p>El mapa no está disponible. Usa la lista.</p></div>
      : <><div className="map-controls">
        <button type="button" aria-label="Acercar" onClick={() => zoom(1)}>+</button>
        <button type="button" aria-label="Alejar" onClick={() => zoom(-1)}>−</button>
        <button type="button" aria-label="Ver todo el mundo" onClick={() => map.current?.jumpTo({center, zoom: 0.65})}><Icon name="globe" /></button>
      </div><span className="map-credit">Natural Earth</span></>}
  </div>
}
