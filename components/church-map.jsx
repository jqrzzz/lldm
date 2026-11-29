'use client'

import { useEffect, useRef, useState } from 'react'
import { LngLatBounds, Map as LibreMap, Marker, setWorkerUrl } from 'maplibre-gl'
import world from 'world-atlas/countries-110m.json'
import { feature, mesh } from 'topojson-client'
import { Icon } from './icons'
import { liveNow, watchLinks } from '../lib/viewer.mjs'

const land = feature(world, world.objects.land)
const center = [-30, 20]
const style = {
  version: 8,
  sources: {
    land: { type: 'geojson', data: land },
    borders: { type: 'geojson', data: mesh(world, world.objects.countries, (a, b) => a !== b) },
  },
  layers: [
    { id: 'water', type: 'background', paint: { 'background-color': '#e3f2fc' } },
    { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': '#99bedc', 'fill-outline-color': '#f1f9ff' } },
    { id: 'borders', type: 'line', source: 'borders', paint: { 'line-color': '#e8f5fe', 'line-width': 1 } },
  ],
}

function fitPins(map, points) {
  if (!map) return
  if (!points.length) {
    map.jumpTo({ center, zoom: 0.65 })
    return
  }
  const bounds = new LngLatBounds()
  points.forEach(church => bounds.extend([church.longitude, church.latitude]))
  map.fitBounds(bounds, { padding: 55, maxZoom: points.length === 1 ? 10 : 13, duration: 0 })
}

export default function ChurchMap({ churches, onSelect, favorite, now, demo }) {
  const container = useRef(null)
  const map = useRef(null)
  const lastPositions = useRef(null)
  const buttons = useRef(new Map())
  const select = useRef(onSelect)
  select.current = onSelect
  const [fallback, setFallback] = useState(false)
  const points = churches.filter(church => Number.isFinite(church.latitude) && Number.isFinite(church.longitude))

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
      lastPositions.current = null
    }
  }, [])

  useEffect(() => {
    if (!map.current || fallback) return
    const points = churches.filter(church => Number.isFinite(church.latitude) && Number.isFinite(church.longitude))
    const markers = points.map(church => {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'map-pin'
      button.addEventListener('click', () => select.current(church.slug))
      buttons.current.set(church.slug, button)
      return new Marker({ element: button, anchor: 'center' }).setLngLat([church.longitude, church.latitude]).addTo(map.current)
    })
    const positions = points.map(church => [church.slug, church.longitude, church.latitude].join(':')).join(';')
    if (lastPositions.current !== positions) {
      fitPins(map.current, points)
      lastPositions.current = positions
    }
    return () => {
      markers.forEach(marker => marker.remove())
      buttons.current.clear()
    }
  }, [churches, fallback])

  useEffect(() => {
    for (const church of churches) {
      const button = buttons.current.get(church.slug)
      if (!button) continue
      const live = demo ? church.demoLive : watchLinks(church.destinations).some(link => liveNow(link, now))
      button.classList.toggle('favorite', church.slug === favorite)
      button.classList.toggle('live', Boolean(live))
      button.textContent = live ? '▶' : church.slug === favorite ? '★' : '●'
      button.setAttribute('aria-label', live ? `${church.name} · ${demo ? 'En vivo · ejemplo' : 'En vivo'}` : church.name)
    }
  }, [churches, favorite, now, demo, fallback])

  function zoom(delta) {
    if (map.current) map.current.jumpTo({ zoom: map.current.getZoom() + delta })
  }

  return <div className="map-frame" role="region" aria-label="Mapa de congregaciones">
    <div ref={container} className="map-canvas" hidden={fallback} />
    {fallback ? <div className="map-fallback"><Icon name="globe" /><p>El mapa no está disponible. Usa la lista.</p></div>
      : <><div className="map-controls">
        <button type="button" aria-label="Acercar" onClick={() => zoom(1)}>+</button>
        <button type="button" aria-label="Alejar" onClick={() => zoom(-1)}>−</button>
        <button type="button" aria-label="Ver todos los pines" onClick={() => fitPins(map.current, points)}><Icon name="globe" /></button>
      </div><span className="map-credit">Natural Earth{points.some(church => church.position_attribution === 'osm') && <> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a></>}</span></>}
  </div>
}
