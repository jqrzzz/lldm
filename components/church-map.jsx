'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './church-map.css'
import world from 'world-atlas/countries-110m.json'
import { feature } from 'topojson-client'
import { Icon } from './icons'
import { clusterIndex, mapPoints, maxZoom, pinStatus, separatePins, visiblePins } from '../lib/map-pins.mjs'

// Natural Earth wraps a few rings at 180°. Keep those in a continuous
// longitude range so Leaflet does not draw Fiji and Russia across the oceans.
const countries = feature(world, world.objects.countries)
for (const { geometry } of countries.features) {
  if (geometry.type !== 'MultiPolygon') continue
  for (const [ring] of geometry.coordinates) {
    if (!ring.some(([lng], i) => i && Math.abs(lng - ring[i - 1][0]) > 180)) continue
    if (ring.some(([,lat]) => lat <= -80)) continue
    for (const point of ring) if (point[0] < 0) point[0] += 360
  }
}
const colors = ['#f6f5ec', '#f0f3e9', '#fff9ed', '#f8f9f1']
const continents = [
  ['América', 66, -95], ['Europa', 71, 32], ['Asia', 46, 104], ['África', -14, 20], ['Oceanía', -18, 130],
]

function addBaseMap(map, setUnavailable) {
  // The built-in overview remains beneath individual street tiles on slow or offline connections.
  L.geoJSON(countries, {
    interactive: false,
    style: area => ({
      fillColor: colors[Number(area.id) % colors.length] ?? colors[0], fillOpacity: 1,
      color: '#b1c8c7', weight: 0.8,
    }),
  }).addTo(map)
  map.createPane('streets').style.zIndex = 425
  const streets = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    pane: 'streets', minZoom: 5, maxZoom, noWrap: true, updateWhenIdle: true,
    keepBuffer: 0, referrerPolicy: 'strict-origin-when-cross-origin',
  })
  streets.on('loading', () => setUnavailable(false))
  streets.on('tileerror', () => setUnavailable(true))
  streets.addTo(map)
}

function focusZoom(church) {
  return church.precision === 'locality' ? 11 : 15
}

function fitPins(map, points) {
  if (!map || !points.length) return
  const bounds = L.latLngBounds(points.map(item => [item.latitude, item.longitude]))
  const worldView = bounds.getEast() - bounds.getWest() > 300
  map.fitBounds(bounds, {
    padding: [worldView ? 20 : 44, 52], maxZoom: points.length === 1 ? focusZoom(points[0]) : 15, animate: false,
  })
}

// Leaflet handles dragging and positioning. Native buttons retain keyboard
// activation, focus, and the latest React handlers when the directory refreshes.
function Marker({ map, lat, lng, children, priority = 0 }) {
  const [element] = useState(() => document.createElement('div'))
  useEffect(() => {
    const icon = L.divIcon({ html: element, className: 'map-anchor', iconSize: [0, 0] })
    const marker = L.marker([lat, lng], {
      icon, keyboard: false, interactive: false, zIndexOffset: priority,
    }).addTo(map)
    L.DomEvent.disableClickPropagation(element)
    return () => {
      L.DomEvent.off(element)
      marker.remove()
    }
  }, [map, element, lat, lng, priority])
  return createPortal(children, element)
}

function Pin({ map, pin, status, demo, favorite, onClick, caption }) {
  const { entries, live, place } = status
  const cluster = entries.length > 1
  const active = live.length > 0
  const saved = pin.slugs.includes(favorite)
  const broadcast = `${cluster ? live.length + ' en vivo' : 'En vivo'}${demo ? ' · ejemplo' : ''}`
  const label = [
    place, cluster && `${entries.length} iglesias`, saved && 'Mi iglesia',
    active && broadcast,
    cluster && 'Ver grupo',
  ].filter(Boolean).join(' · ')

  return <Marker map={map} lat={pin.lat} lng={pin.lng} priority={active ? 2000 : saved ? 1000 : 0}>
    <button type="button" className={`map-pin${cluster ? ' map-group' : ''}${active ? ' live' : ''}${saved ? ' favorite' : ''}`}
      aria-label={label} title={label} onClick={onClick}>
      {cluster ? entries.length : <Icon name={active ? 'play' : saved ? 'star' : 'church'} />}
      {cluster && active && <span className="map-live-count"><Icon name="play" />{live.length}</span>}
      {saved && !active && cluster && <span className="map-saved"><Icon name="star" /></span>}
      {caption && <span className="map-caption">{active ? broadcast : place}</span>}
    </button>
  </Marker>
}

function Credits({ points }) {
  const sources = new Set(points.map(church => church.position_attribution))
  return <div className="map-credit">
    Natural Earth · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>
    {sources.has('geonames') && <> · <a href="https://www.geonames.org/">GeoNames</a></>}
    {sources.has('inegi') && <> · <a href="https://www.inegi.org.mx/app/mapa/denue/">INEGI · DENUE</a></>}
    {sources.has('ibge') && <> · <a href="https://ftp.ibge.gov.br/Cadastro_Nacional_de_Enderecos_para_Fins_Estatisticos/Censo_Demografico_2022/">IBGE · CNEFE 2022</a></>}
    {sources.has('toronto') && <> · <a href="https://open.toronto.ca/open-data-licence/">City of Toronto</a></>}
    {sources.has('cartociudad') && <> · <a href="https://www.cartociudad.es/">CartoCiudad 2026 · CC BY 4.0 · IGN y colaboradores</a></>}
    {sources.has('abs') && <> · <a href="https://geo.abs.gov.au/arcgis/rest/services/ASGS2021/SUA/MapServer/2">ABS · ASGS 2021 · CC BY 4.0</a></>}
  </div>
}

export default function ChurchMap({ churches, onSelect, favorite, now, demo, camera }) {
  const container = useRef(null)
  const map = useRef(null)
  const picker = useRef(null)
  const [group, setGroup] = useState(null)
  const [view, setView] = useState(null)
  const [fallback, setFallback] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const points = useMemo(() => mapPoints(churches), [churches])
  const bySlug = useMemo(() => new Map(points.map(item => [item.slug, item])), [points])
  const saved = bySlug.get(favorite)
  const status = pin => pinStatus(pin, bySlug, now, demo)
  const choice = group && status(group)
  const choices = choice ? group.liveOnly ? choice.live : [
    ...choice.live, ...choice.entries.filter(item => !choice.live.includes(item)),
  ] : []

  useEffect(() => {
    if (group) picker.current.showModal()
  }, [group])

  useEffect(() => {
    let instance, observer
    try {
      instance = L.map(container.current, {
        zoomControl: false, attributionControl: false, scrollWheelZoom: false,
        zoomSnap: 0.125, minZoom: 0, maxZoom, zoomAnimation: false, inertia: false,
        maxBounds: [[-85, -190], [85, 190]], maxBoundsViscosity: 1,
      })
      addBaseMap(instance, setUnavailable)
      if (window.ResizeObserver) {
        observer = new ResizeObserver(() => instance.invalidateSize({ animate: false }))
        observer.observe(container.current)
      }
      map.current = instance
    } catch {
      setFallback(true)
    }
    return () => {
      observer?.disconnect()
      instance?.remove()
      map.current = null
    }
  }, [])

  useEffect(() => {
    const instance = map.current
    if (!instance || !points.length) return
    const index = clusterIndex(points)
    const positions = points.map(item => [item.slug, item.latitude, item.longitude].join(':')).join(';')
    if (camera.current?.positions !== positions) fitPins(instance, points)
    else if (instance.getZoom() === undefined) instance.setView(camera.current.center, camera.current.zoom, { animate: false })

    function renderPins() {
      const zoom = instance.getZoom()
      const bounds = instance.getBounds()
      camera.current = { positions, center: instance.getCenter(), zoom }
      const project = pin => instance.latLngToContainerPoint(pin)
      const visible = visiblePins(index, [bounds.getWest(), bounds.getSouth(), bounds.getEast(), bounds.getNorth()], zoom)
      const pins = separatePins(visible, zoom, project)
      const coords = pins.map(project)
      // Leave small and densely populated areas uncluttered.
      const size = instance.getSize()
      const spaceFor = ({ x, y }, offset) => x > 42 && size.x - x > 42 && y > 12 && size.y - y > offset + 12 &&
        !coords.some(p => Math.abs(x - p.x) < (offset ? 82 : 56) && Math.abs(y + offset - p.y) < 35)
      const labels = zoom < 3.5 ? continents.filter(([,lat,lng]) => spaceFor(instance.latLngToContainerPoint([lat,lng]), 0)) : []
      setView({ pins, labels, zoom, captions: coords.map(p => spaceFor(p, 39)) })
    }
    renderPins()
    instance.on('moveend resize', renderPins)
    return () => { instance.off('moveend resize', renderPins) }
  }, [points, camera])

  function expand(pin) {
    map.current.setView([pin.lat, pin.lng], pin.zoom, { animate: false })
    map.current.getContainer().focus({ preventScroll: true })
  }

  function selectPin(pin, info) {
    if (pin.slugs.length === 1) return onSelect(pin.slugs[0])
    if (!info.live.length && pin.zoom <= maxZoom) return expand(pin)
    setGroup({ ...pin, liveOnly: pin.zoom <= maxZoom })
  }

  return <><div className="map-frame" role="region" aria-label="Mapa de congregaciones">
    <div ref={container} className="map-canvas" hidden={fallback} aria-label="Mapa interactivo" />
    {fallback ? <div className="map-fallback"><Icon name="globe" /><p>El mapa no está disponible. Usa la lista.</p></div>
      : view && <>
        {view.labels.map(([label, lat, lng]) => <Marker key={label} map={map.current} lat={lat} lng={lng} priority={-1000}>
          <span aria-hidden="true" className="map-region">{label}</span>
        </Marker>)}
        {view.pins.map((pin, i) => {
          const info = status(pin)
          return info.entries.length > 0 && <Pin key={pin.id} map={map.current} pin={pin} status={info} demo={demo}
            favorite={favorite} caption={view.captions[i] && (info.place || info.live.length > 0)} onClick={() => selectPin(pin, info)} />
        })}
        {unavailable && view.zoom >= 5 && <p className="map-credit" role="status">No se pudieron cargar todas las calles. Los pines siguen disponibles.</p>}
        <div className="map-controls" role="group" aria-label="Controles del mapa">
          <button type="button" aria-label="Alejar" disabled={view.zoom <= 0} onClick={() => map.current.zoomOut()}>−</button>
          <button type="button" aria-label="Acercar" disabled={view.zoom >= maxZoom} onClick={() => map.current.zoomIn()}>+</button>
          <button type="button" aria-label="Ver todos los pines" title="Ver todos los pines" onClick={() => fitPins(map.current, points)}><Icon name="globe" /></button>
          {saved && <button type="button" className="map-my-church" onClick={() =>
            map.current.setView([saved.latitude, saved.longitude], focusZoom(saved), { animate: false })}>
            <Icon name="star" />Mi iglesia
          </button>}
        </div>
      </>}
    <Credits points={points} />
  </div>
    <dialog ref={picker} className="glass map-picker" aria-labelledby="map-group-title" onClose={() => setGroup(null)}>
      <h2 id="map-group-title">{group?.liveOnly ? `En vivo${demo ? ' · ejemplo' : ''}` : 'Iglesias en esta zona'}</h2>
      <div className="church-list">
        {choices.map(church => <button type="button" className="church-row" key={church.slug} onClick={() => {
          picker.current.close()
          onSelect(church.slug)
        }}>
          <span className="row-copy">
            <strong>{church.name}</strong>
            <span>{church.region || church.locality}</span>
            {choice.live.includes(church) && <span className="status live">En vivo{demo && ' · ejemplo'}</span>}
          </span>
          <Icon name="next" />
        </button>)}
        {!choices.length && <p role="status">{group?.liveOnly ? 'La transmisión ya no está confirmada.' : 'Ya no hay iglesias en esta zona.'}</p>}
      </div>
      <form method="dialog">
        {group?.zoom <= maxZoom && <button type="button" className="action secondary" onClick={() => { picker.current.close(); expand(group) }}>Acercar en el mapa</button>}
        <button className="text-action">Volver al mapa</button>
      </form>
    </dialog>
  </>
}
