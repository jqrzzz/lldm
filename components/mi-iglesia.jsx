'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from './icons'
import { BrandMark } from './brand-mark'
import { demoChurches } from '../lib/demo.mjs'
import { churchPhotoFor } from '../lib/directory-data/church-photos.mjs'
import { hasMapPoint, liveNow, rankedWatchLinks, searchKey, watchLinks } from '../lib/viewer.mjs'

const ChurchMap = dynamic(() => import('./church-map'), {
  ssr: false,
  loading: () => <div className="map-frame map-fallback"><Icon name="globe" /></div>,
})
const nav = [['home', 'Inicio', 'home'], ['map', 'Mapa', 'globe'], ['streams', 'Ver', 'play']]
const platforms = { youtube: 'YouTube', facebook: 'Facebook', website: 'Sitio web', zoom: 'Zoom' }
const dayNames = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']
const countryNames = new Intl.DisplayNames(['es'], { type: 'region' })
const watchLabels = { join: 'Entrar a Zoom', watch: 'Ver transmisión', broadcast_page: 'Página de transmisiones', channel: 'Abrir canal' }

function viewingLabel(link) {
  if (link.label) return link.label
  return link.kind === 'channel' && link.provider === 'facebook' ? 'Página de Facebook' : watchLabels[link.kind]
}

function Action({ children, icon = 'play', href, onClick, secondary = false }) {
  const className = `action ${secondary ? 'secondary' : 'primary'}`
  const contents = <><Icon name={icon} />{children}</>
  return href
    ? <a className={className} href={href} referrerPolicy="no-referrer">{contents}</a>
    : <button className={className} type="button" onClick={onClick}>{contents}</button>
}

function Status({ church, now, demo }) {
  const links = watchLinks(church?.destinations)
  const live = demo ? church?.demoLive : links.some(link => liveNow(link, now))
  const label = live ? (demo ? 'En vivo · ejemplo' : 'En vivo')
    : links.length ? 'Enlace público disponible' : 'Sin transmisión confirmada'
  return <span className={`status ${live ? 'live' : ''}`}>{label}</span>
}

function ChurchRow({ church, onSelect, favorite, demo, now }) {
  return <button className="church-row" type="button" onClick={() => onSelect(church.slug)}>
    <span className="row-icon"><Icon name={church.slug === favorite ? 'star' : 'church'} /></span>
    <span className="row-copy">
      <strong>{church.name}</strong>
      <span>{church.region || church.locality}</span>
      <Status church={church} now={now} demo={demo} />
    </span>
    <Icon name="next" />
  </button>
}

function Destination({ link, now, name, region }) {
  const live = liveNow(link, now)
  return <a className="church-row destination" href={link.url} referrerPolicy="no-referrer">
    <span className="row-icon"><Icon name="play" /></span>
    <span className="row-copy">
      <strong>{name ?? viewingLabel(link)}</strong>
      <span>{[region, name ? viewingLabel(link) : platforms[link.provider], live ? 'En vivo' : null].filter(Boolean).join(' · ')}</span>
    </span>
    <Icon name="next" />
  </a>
}

export function MiIglesia({ directory }) {
  const router = useRouter()
  const [view, setView] = useState('home')
  const [previous, setPrevious] = useState('home')
  const [selected, setSelected] = useState(null)
  const [favorite, setFavorite] = useState('national-city')
  const [search, setSearch] = useState('')
  const [country, setCountry] = useState('')
  const [mapChurchSlug, setMapChurchSlug] = useState(null)
  const [mapVisible, setMapVisible] = useState(true)
  const [demo, setDemo] = useState(false)
  const [now, setNow] = useState(null)
  const [announcement, setAnnouncement] = useState('')
  const heading = useRef(null)
  const dialog = useRef(null)
  const moveFocus = useRef(false)
  const churches = demo ? demoChurches : directory.churches
  const countries = useMemo(() => [...new Set(churches.map(item => item.country_code).filter(Boolean))]
    .sort((a, b) => countryNames.of(a).localeCompare(countryNames.of(b), 'es')), [churches])
  const selectedCountry = countries.includes(country) ? country : ''
  const homeChurch = churches.find(church => church.slug === (demo ? 'national-city' : favorite)) ?? (demo ? demoChurches[0] : churches[0])
  const church = view === 'detail' ? churches.find(item => item.slug === selected) : homeChurch
  const filtered = useMemo(() => {
    if (mapChurchSlug) return churches.filter(item => item.slug === mapChurchSlug)
    const query = searchKey(search.trim())
    return churches.filter(item => (!selectedCountry || item.country_code === selectedCountry) &&
      searchKey([item.name, item.locality, item.region, item.address, item.country_code && countryNames.of(item.country_code)].filter(Boolean).join(' ')).includes(query))
      .sort((a, b) => a.name.localeCompare(b.name, 'es'))
  }, [churches, search, selectedCountry, mapChurchSlug])
  const mappedCount = filtered.filter(hasMapPoint).length
  const publicBroadcasts = demo ? [] : directory.broadcasts
  const watchable = churches.filter(item => demo ? item.demoLive : watchLinks(item.destinations).length)
  const links = rankedWatchLinks(church?.destinations, now)
  const primary = links[0]
  const website = church?.destinations?.find(link => link.kind === 'official_site')
  const photo = view === 'detail' && church && !demo ? churchPhotoFor(church) : null
  const directions = !demo && church?.address && ['street', 'parcel', 'building'].includes(church.precision)
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(church.address)}`
    : null

  useEffect(() => {
    try { setFavorite(localStorage.getItem('mi-iglesia-favorite') || 'national-city') } catch {}
  }, [])

  useEffect(() => {
    if (!directory.configured || demo) return
    function refresh() {
      if (document.visibilityState === 'visible') router.refresh()
    }
    const timer = window.setInterval(refresh, 60000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [directory.configured, demo, router])

  useEffect(() => {
    const expiryTimes = [...directory.churches.flatMap(church => church.destinations), ...directory.broadcasts]
      .filter(link => link.state === 'live')
      .map(link => Date.parse(link.live_until))
    let timer
    function update() {
      const time = Date.now()
      setNow(time)
      const next = Math.min(...expiryTimes.filter(expiry => expiry > time))
      if (Number.isFinite(next)) timer = window.setTimeout(update, next - time + 10)
    }
    update()
    return () => window.clearTimeout(timer)
  }, [directory])

  useEffect(() => {
    if (moveFocus.current) {
      heading.current?.focus()
      moveFocus.current = false
    }
  }, [view, selected, demo])

  function go(next) {
    if (next === view) return
    moveFocus.current = true
    setView(next)
    setSelected(null)
  }

  function openChurch(slug) {
    moveFocus.current = true
    setPrevious(view)
    setSelected(slug)
    setView('detail')
  }

  function toggleDemo() {
    moveFocus.current = true
    setDemo(!demo)
    setView('home')
    setSelected(null)
    clearMapFilters()
    setMapVisible(true)
  }

  function clearMapFilters() {
    setSearch('')
    setCountry('')
    setMapChurchSlug(null)
  }

  function showChurchOnMap() {
    setSearch(church.name)
    setCountry(church.country_code ?? '')
    setMapChurchSlug(church.slug)
    setMapVisible(true)
    go('map')
  }

  function saveFavorite() {
    setFavorite(church.slug)
    try {
      localStorage.setItem('mi-iglesia-favorite', church.slug)
      setAnnouncement('Mi iglesia guardada')
    } catch { setAnnouncement('Mi iglesia guardada por ahora') }
  }

  const churchAction = demo && church?.demoLive
    ? <Action icon="video" onClick={() => dialog.current.showModal()}>Entrar</Action>
    : primary
      ? <Action href={primary.url} icon={primary.kind === 'join' ? 'video' : primary.kind === 'watch' ? 'play' : 'globe'}>{viewingLabel(primary)}</Action>
      : website
        ? <Action href={website.url} icon="globe">{website.label ?? 'Sitio de la iglesia'}</Action>
        : <Action onClick={() => go('streams')}>Buscar transmisiones</Action>

  return <>
    <header className="app-header">
      <span className="brand-icon"><BrandMark /></span>
      <div><span className="eyebrow">LA LUZ DEL MUNDO</span><span className="wordmark">Mi Iglesia</span></div>
    </header>
    <main className={view === 'map' ? 'main wide' : 'main'}>
      {demo && <div className="demo-banner"><span>Modo de prueba</span><button type="button" onClick={toggleDemo}>Salir</button></div>}
      {view === 'home' && <>
        <h1 tabIndex={-1} ref={heading}>Bienvenida</h1>
        <p className="subtitle">Tu iglesia, cerca de ti.</p>
        <section className="hero glass">
          <div className="hero-art hero-art-brand"><span className="hero-mark"><BrandMark /></span></div>
          <div className="favorite-tag"><Icon name={demo || church?.slug === favorite ? 'star' : 'church'} /> {demo || church?.slug === favorite ? 'Mi iglesia' : 'Congregación'}</div>
          <h2>{church?.name ?? 'Directorio'}</h2>
          {church && <p className="subtitle">{church.region || church.locality}</p>}
          <Status church={church} now={now} demo={demo} />
          <div className="stack">
            {churchAction}
            {church && <button type="button" className="text-action" onClick={() => openChurch(church.slug)}>Ver detalles <Icon name="next" /></button>}
          </div>
          {!church && directory.unavailable && <p className="notice">El directorio no está disponible por ahora.</p>}
        </section>
        <div className="footer-line">
          {!demo && <button type="button" className="text-action" onClick={toggleDemo}>Probar la demostración</button>}
          <p>Directorio independiente</p>
        </div>
      </>}
      {view === 'map' && <>
        <h1 tabIndex={-1} ref={heading}>Iglesias del mundo</h1>
        <p className="subtitle">Encuentra una iglesia por ciudad o país.</p>
        <label className="search glass"><Icon name="search" /><span className="sr-only">Buscar ciudad o iglesia</span><input type="search" placeholder="Buscar ciudad o iglesia" value={search} onChange={event => {
          setSearch(event.target.value)
          setMapChurchSlug(null)
        }} /></label>
        {countries.length > 1 && <label className="country-control glass">
          <Icon name="globe" /><span className="sr-only">Filtrar por país</span>
          <select value={selectedCountry} onChange={event => {
            setCountry(event.target.value)
            setMapChurchSlug(null)
          }}>
            <option value="">Todos los países</option>
            {countries.map(code => <option key={code} value={code}>{countryNames.of(code)}</option>)}
          </select>
        </label>}
        <div className="directory-tools">
          <div className="directory-views glass" role="group" aria-label="Vista del directorio">
            <button type="button" aria-pressed={mapVisible} onClick={() => setMapVisible(true)}><Icon name="pin" /> Mapa</button>
            <button type="button" aria-pressed={!mapVisible} onClick={() => setMapVisible(false)}><Icon name="list" /> Lista</button>
          </div>
          <div className="directory-summary">
            <p role="status">{filtered.length} {filtered.length === 1 ? 'iglesia' : 'iglesias'}
              {mapVisible && mappedCount !== filtered.length && ` · ${mappedCount} en el mapa`}
            </p>
            {(search || selectedCountry) && <button type="button" className="text-action" onClick={clearMapFilters}>Quitar filtros</button>}
          </div>
        </div>
        {mapVisible && mappedCount > 0 && <>
          <ChurchMap churches={filtered} onSelect={openChurch} favorite={demo ? 'national-city' : favorite} now={now} demo={demo} />
          <p className="fine-print map-hint">Toca un número para acercarte o un pin para ver la iglesia.</p>
        </>}
        {mapVisible && filtered.length > 0 && mappedCount === 0 && <p className="notice">Las ubicaciones están por confirmar. Consulta la lista.</p>}
        <div className="church-list">
          {filtered.map(item => <ChurchRow key={item.slug} church={item} onSelect={openChurch} now={now} demo={demo} favorite={demo ? 'national-city' : favorite} />)}
          {!filtered.length && <p className="notice">{directory.unavailable && !demo ? 'El directorio no está disponible por ahora.' : search.trim() ? 'No encontramos esa ciudad.' : 'Aún no hay congregaciones verificadas.'}</p>}
        </div>
      </>}
      {view === 'streams' && <>
        <h1 tabIndex={-1} ref={heading}>Transmisiones</h1>
        <p className="subtitle">{demo ? 'Ejemplo de una transmisión.' : 'Toca un enlace para abrirlo.'}</p>
        <div className="church-list">
          {publicBroadcasts.map(link => <Destination key={link.id} link={link} now={now} name={link.publisher} />)}
          {watchable.map(item => demo
            ? <ChurchRow key={item.slug} church={item} onSelect={openChurch} now={now} demo favorite={favorite} />
            : <Destination key={item.slug} link={rankedWatchLinks(item.destinations, now)[0]} now={now} name={item.name} region={item.region} />)}
          {!watchable.length && !publicBroadcasts.length && <div className="glass empty">
            <div className="row-icon"><Icon name="video" /></div>
            <p>{directory.unavailable ? 'Las transmisiones no están disponibles por ahora.' : 'Aún no hay enlaces confirmados.'}</p>
            <button type="button" className="text-action" onClick={toggleDemo}>Probar la demostración</button>
          </div>}
        </div>
      </>}
      {view === 'detail' && church && <>
        <button type="button" className="text-action back" onClick={() => go(previous)}><Icon name="back" /> Volver</button>
        <section className="hero glass detail">
          <div className="hero-art hero-art-brand"><span className="hero-mark"><BrandMark /></span></div>
          <h1 tabIndex={-1} ref={heading}>{church.name}</h1>
          <p className="subtitle">{church.region || church.locality}</p>
          {church.address && <p className="address">{church.address}</p>}
          {church.precision === 'locality' && <p className="fine-print">Área aproximada · {church.locality}{!church.address && ' · Dirección por confirmar'}</p>}
          {church.precision === 'street' && <p className="fine-print">Ubicación aproximada en el mapa{!church.address && ' · Dirección por confirmar'}</p>}
          {!hasMapPoint(church) && <p className="fine-print">Ubicación por confirmar</p>}
          <Status church={church} now={now} demo={demo} />
          <div className="stack">
            {churchAction}
            {primary && website && <Action href={website.url} icon="globe" secondary>{website.label ?? 'Sitio de la iglesia'}</Action>}
            {directions && <Action href={directions} icon="pin" secondary>Cómo llegar</Action>}
            {hasMapPoint(church) &&
              <button type="button" className="text-action" onClick={showChurchOnMap}><Icon name="pin" /> Ver en el mapa</button>}
            {!demo && <button type="button" className="text-action" onClick={saveFavorite}>
              <Icon name={favorite === church.slug ? 'check' : 'star'} />
              {favorite === church.slug ? 'Mi iglesia guardada' : 'Guardar mi iglesia'}
            </button>}
          </div>
          {links.length > 1 && <div className="church-list">{links.slice(1).map(link => <Destination key={link.id} link={link} now={now} />)}</div>}
          {!!church.schedules?.length && <section className="schedule">
            <h2>Horarios habituales</h2>
            <ul>{church.schedules.map(rule => <li key={rule.id}><Icon name="clock" /><span>{dayNames[rule.weekday - 1]} · {rule.time} · {rule.name}</span></li>)}</ul>
          </section>}
          {photo && <figure className="venue-photo">
            <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt}
              sizes="(max-width: 680px) calc(100vw - 84px), 526px" />
            <figcaption className="fine-print">
              <a href={photo.source} referrerPolicy="no-referrer">Foto de {photo.author}{photo.year && ` (${photo.year})`}</a>
              <a href={photo.licenseUrl} referrerPolicy="no-referrer">{photo.license}</a>
            </figcaption>
          </figure>}
          {!!church.sources?.length && <details className="source-link">
            <summary>Fuentes</summary>
            <ul>{church.sources.map(source => <li key={source.url}><a href={source.url} referrerPolicy="no-referrer">{source.name}</a></li>)}</ul>
          </details>}
        </section>
      </>}
      {view === 'detail' && !church && <>
        <h1 tabIndex={-1} ref={heading}>Congregación no disponible</h1>
        <p className="subtitle">Vuelve al directorio.</p>
        <button type="button" className="text-action back" onClick={() => go(previous)}><Icon name="back" /> Volver</button>
      </>}
      <dialog ref={dialog} className="glass" aria-labelledby="demo-title" aria-describedby="demo-description"><div className="hero-art"><Icon name="video" /></div><h2 id="demo-title">¡Lista para entrar!</h2><p id="demo-description" className="subtitle">Esto es una demostración.</p><form method="dialog"><button className="action primary" autoFocus><Icon name="back" /> Volver</button></form></dialog>
      <div className="sr-only" aria-live="polite">{announcement}</div>
    </main>
    <nav aria-label="Navegación principal" className="glass bottom-nav">
      {nav.map(([key, label, icon]) => <button type="button" key={key} aria-current={(view === key || (view === 'detail' && previous === key)) ? 'page' : undefined} onClick={() => go(key)}><Icon name={icon} />{label}</button>)}
    </nav>
  </>
}
