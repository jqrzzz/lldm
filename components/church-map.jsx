'use client'

import { useEffect, useRef, useState } from 'react'
import { LngLatBounds, Map as LibreMap, Marker, setWorkerUrl } from 'maplibre-gl'
import world from 'world-atlas/countries-110m.json'
import { feature, mesh } from 'topojson-client'
import Supercluster from 'supercluster'
import { Icon } from './icons'
import { hasMapPoint, liveNow, watchLinks } from '../lib/viewer.mjs'

const land = feature(world, world.objects.land)
const center = [-30, 20]
const maxZoom = 16
const style = {
  version: 8,
  sources: {
    land: { type: 'geojson', data: land },
    borders: { type: 'geojson', data: mesh(world, world.objects.countries, (a, b) => a !== b) },
  },
  layers: [
    { id: 'water', type: 'background', paint: { 'background-color': '#e9f4ff' } },
    { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': '#a7c7e6', 'fill-outline-color': '#f6faff' } },
    { id: 'borders', type: 'line', source: 'borders', paint: { 'line-color': '#f3f7ff', 'line-width': 1 } },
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

export default function ChurchMap({ churches, onSelect, favorite, now, demo, camera }) {
  const container = useRef(null)
  const map = useRef(null)
  const lastPositions = useRef(null)
  const buttons = useRef(new Map())
  const select = useRef(onSelect)
  const groupDialog = useRef(null)
  const pinState = useRef(null)
  select.current = onSelect
  pinState.current = { churches, favorite, now, demo }
  const [fallback, setFallback] = useState(false)
  const [group, setGroup] = useState([])
  const points = churches.filter(hasMapPoint)

  useEffect(() => {
    let instance
    try {
      // Webpack emits the worker as a same-origin asset alongside the application.
      setWorkerUrl(new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url).href)
      instance = new LibreMap({
        container: container.current, style, center, zoom: 0.65,
        minZoom: -2, maxZoom, renderWorldCopies: false, dragRotate: false,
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
    const instance = map.current
    if (!instance || fallback) return
    const points = churches.filter(hasMapPoint)
    const bySlug = new Map(points.map(church => [church.slug, church]))
    // MapLibre uses 512px world tiles. At that extent these groups separate touch-sized pins.
    const index = new Supercluster({ radius: 58, maxZoom, extent: 512 }).load(points.map(church => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [church.longitude, church.latitude] },
      properties: { slug: church.slug },
    })))
    const markers = new Map()
    const positions = points.map(church => [church.slug, church.longitude, church.latitude].join(':')).join(';')

    function renderPins() {
      camera.current = { positions, center: instance.getCenter(), zoom: instance.getZoom() }
      const bounds = instance.getBounds()
      const visible = index.getClusters([bounds.getWest(), bounds.getSouth(), bounds.getEast(), bounds.getNorth()], Math.floor(instance.getZoom()))
      const keep = new Set()
      for (const { geometry, properties } of visible) {
        const id = properties.cluster ? `cluster-${properties.cluster_id}` : properties.slug
        keep.add(id)
        if (markers.has(id)) continue
        const button = document.createElement('button')
        button.type = 'button'
        button.className = 'map-pin'
        if (properties.cluster) {
          button.classList.add('map-group')
          button.textContent = properties.point_count
          button.setAttribute('aria-label', `${properties.point_count} iglesias · Ver grupo`)
          button.addEventListener('click', () => {
            const zoom = index.getClusterExpansionZoom(properties.cluster_id)
            if (zoom <= maxZoom) {
              instance.jumpTo({ center: geometry.coordinates, zoom })
            } else {
              const entries = index.getLeaves(properties.cluster_id, Infinity).map(leaf => bySlug.get(leaf.properties.slug))
              setGroup(entries)
              groupDialog.current?.showModal()
            }
          })
        } else {
          button.addEventListener('click', () => select.current(properties.slug))
          buttons.current.set(properties.slug, button)
        }
        markers.set(id, new Marker({ element: button, anchor: 'center' }).setLngLat(geometry.coordinates).addTo(instance))
      }
      for (const [id, marker] of markers) {
        if (keep.has(id)) continue
        marker.remove()
        markers.delete(id)
        buttons.current.delete(id)
      }
      paintPins(buttons.current, pinState.current)
    }

    if (lastPositions.current !== positions) {
      if (camera.current?.positions === positions) instance.jumpTo(camera.current)
      else fitPins(instance, points)
      lastPositions.current = positions
    }
    renderPins()
    instance.on('moveend', renderPins)
    instance.on('resize', renderPins)
    return () => {
      instance.off('moveend', renderPins)
      instance.off('resize', renderPins)
      markers.forEach(marker => marker.remove())
      buttons.current.clear()
    }
  }, [churches, fallback, camera])

  useEffect(() => {
    paintPins(buttons.current, pinState.current)
  }, [churches, favorite, now, demo, fallback])

  function zoom(delta) {
    if (map.current) map.current.jumpTo({ zoom: map.current.getZoom() + delta })
  }

  return <><div className="map-frame" role="region" aria-label="Mapa de congregaciones">
    <div ref={container} className="map-canvas" hidden={fallback} />
    {fallback ? <div className="map-fallback"><Icon name="globe" /><p>El mapa no está disponible. Usa la lista.</p></div>
      : <div className="map-footer">
        <div className="map-controls" role="group" aria-label="Controles del mapa">
          <button type="button" aria-label="Acercar" onClick={() => zoom(1)}>+</button>
          <button type="button" aria-label="Alejar" onClick={() => zoom(-1)}>−</button>
          <button type="button" aria-label="Ver todos los pines" onClick={() => fitPins(map.current, points)}><Icon name="globe" /></button>
        </div>
        <span className="map-credit">
          Natural Earth
          {points.some(church => church.position_attribution === 'geonames') && <> · <a href="https://www.geonames.org/">GeoNames</a></>}
          {points.some(church => church.position_attribution === 'osm') && <> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a></>}
          {points.some(church => church.position_attribution === 'inegi') && <> · <a href="https://www.inegi.org.mx/app/mapa/denue/">INEGI · DENUE</a></>}
          {points.some(church => church.position_attribution === 'ibge') && <> · <a href="https://ftp.ibge.gov.br/Cadastro_Nacional_de_Enderecos_para_Fins_Estatisticos/Censo_Demografico_2022/">IBGE · CNEFE 2022</a></>}
          {points.some(church => church.position_attribution === 'toronto') && <> · <a href="https://open.toronto.ca/open-data-licence/">City of Toronto</a></>}
          {points.some(church => church.position_attribution === 'cartociudad') && <> · <a href="https://www.cartociudad.es/">CartoCiudad 2026 · CC BY 4.0 · IGN y colaboradores</a></>}
          {points.some(church => church.position_attribution === 'abs') && <> · <a href="https://geo.abs.gov.au/arcgis/rest/services/ASGS2021/SUA/MapServer/2">ABS · ASGS 2021 · CC BY 4.0</a></>}
        </span>
      </div>}
  </div>
    <dialog ref={groupDialog} className="glass" aria-labelledby="map-group-title">
      <h2 id="map-group-title">Iglesias en esta zona</h2>
      <div className="church-list">
        {group.map(church => <button type="button" className="church-row" key={church.slug} onClick={() => {
          groupDialog.current.close()
          select.current(church.slug)
        }}>{church.name}</button>)}
      </div>
      <form method="dialog"><button className="action secondary">Volver al mapa</button></form>
    </dialog>
  </>
}

function paintPins(buttons, { churches, favorite, now, demo }) {
  for (const church of churches) {
    const button = buttons.get(church.slug)
    if (!button) continue
    const live = demo ? church.demoLive : watchLinks(church.destinations).some(link => liveNow(link, now))
    button.classList.toggle('favorite', church.slug === favorite)
    button.classList.toggle('live', Boolean(live))
    button.textContent = live ? '▶' : church.slug === favorite ? '★' : '●'
    button.setAttribute('aria-label', live ? `${church.name} · ${demo ? 'En vivo · ejemplo' : 'En vivo'}` : church.name)
  }
}
