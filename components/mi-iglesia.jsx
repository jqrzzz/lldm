'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from './icons'
import { BrandMark } from './brand-mark'
import { demoChurches } from '../lib/demo.mjs'
import { churchPhotoFor } from '../lib/directory-data/church-photos.mjs'
import { hasMapPoint, liveNow, rankedWatchLinks, searchKey, viewerHref, viewerRoute } from '../lib/viewer.mjs'

const ChurchMap = dynamic(() => import('./church-map'), {
  ssr: false,
  loading: () => <div className="map-frame map-fallback" role="status"><Icon name="globe" />Cargando mapa…</div>,
})
const nav = [['home', 'Inicio', 'home'], ['map', 'Mapa', 'pin'], ['streams', 'Ver', 'play']]
const directoryPageSize = 24
const platforms = { youtube: 'YouTube', facebook: 'Facebook', website: 'Sitio web', zoom: 'Zoom' }
const dayNames = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']
const countryNames = new Intl.DisplayNames(['es'], { type: 'region' })
const watchLabels = { join: 'Entrar a Zoom', watch: 'Abrir video', broadcast_page: 'Página de transmisiones', channel: 'Abrir canal' }

function viewingLabel(link) {
  if (link.label) return link.label
  if (link.kind === 'watch' && link.state === 'ended') return 'Ver grabación'
  return link.kind === 'channel' && link.provider === 'facebook' ? 'Página de Facebook' : watchLabels[link.kind]
}

function viewingGroup(link, now) {
  if (liveNow(link, now)) return 'live'
  return link.state === 'ended' ? 'recording' : 'link'
}

function churchSearchText(church) {
  return [church.name, church.locality, church.region, church.address, church.country_code && countryNames.of(church.country_code)]
}

function matchesSearch(fields, query) {
  const text = searchKey(fields.filter(Boolean).join(' '))
  return searchKey(query.trim()).split(/\s+/).every(word => text.includes(word))
}

function Action({ children, icon = 'play', href, onClick, secondary = false }) {
  const className = `action ${secondary ? 'secondary' : 'primary'}`
  const contents = <><Icon name={icon} /><span>{children}</span></>
  return href
    ? <a className={className} href={href} referrerPolicy="no-referrer">{contents}</a>
    : <button className={className} type="button" onClick={onClick}>{contents}</button>
}

function Status({ church, now, demo }) {
  const primary = rankedWatchLinks(church?.destinations, now)[0]
  const live = demo ? church?.demoLive : primary && liveNow(primary, now)
  const label = live ? (demo ? 'En vivo · ejemplo' : 'En vivo')
    : primary?.state === 'ended' ? 'Grabación'
      : primary ? 'Enlace público' : null
  return label && <span className={`status ${live ? 'live' : ''}`}>{label}</span>
}

function ChurchRow({ church, onSelect, favorite, demo, now, id }) {
  return <button id={id} className="church-row" type="button" onClick={() => onSelect(church.slug)}>
    <span className="row-icon"><Icon name={church.slug === favorite ? 'star' : 'church'} /></span>
    <span className="row-copy">
      <strong>{church.name}</strong>
      <span>{church.region || church.locality}</span>
      <Status church={church} now={now} demo={demo} />
    </span>
    <Icon name="next" />
  </button>
}

function Destination({ link, now, name, region, favorite }) {
  const live = liveNow(link, now)
  return <a className={`church-row destination${live ? ' destination-live' : ''}${favorite ? ' destination-favorite' : ''}`} href={link.url} referrerPolicy="no-referrer">
    <span className="row-icon"><Icon name={live || link.kind === 'watch' ? 'play' : link.kind === 'join' ? 'video' : 'globe'} /></span>
    <span className="row-copy">
      <strong>{name ?? viewingLabel(link)}</strong>
      <span>{[region, name ? viewingLabel(link) : platforms[link.provider], live ? 'En vivo' : null].filter(Boolean).join(' · ')}</span>
    </span>
    <Icon name="next" />
  </a>
}

function SearchField({ label, placeholder = label, value, onChange }) {
  return <label className="search glass">
    <Icon name="search" />
    <span className="sr-only">{label}</span>
    <input type="search" placeholder={placeholder} value={value} onChange={event => onChange(event.target.value)} />
  </label>
}

function Results({ items, pageSize, moreLabel, render, limit: controlledLimit, onLimitChange }) {
  const [localLimit, setLocalLimit] = useState(pageSize)
  const limit = controlledLimit ?? localLimit
  const setLimit = onLimitChange ?? setLocalLimit
  const list = useRef(null)
  const firstNewResult = useRef(null)
  useEffect(() => {
    if (firstNewResult.current !== null) {
      list.current?.children[firstNewResult.current]?.focus()
      firstNewResult.current = null
    }
  }, [limit])
  return <div className="church-list" ref={list}>
    {items.slice(0, limit).map(render)}
    {items.length > limit && <button type="button" className="text-action more-results" onClick={() => {
      firstNewResult.current = limit
      setLimit(limit + pageSize)
    }}>{moreLabel}</button>}
  </div>
}

function VenuePhoto({ photo, cover = false }) {
  const credit = `${photo.author}${photo.year ? ` (${photo.year})` : ''}`
  return <figure className={cover ? 'home-cover' : 'venue-photo'}>
    <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} preload={cover}
      sizes={cover ? '(max-width: 640px) calc(100vw - 44px), (max-width: 799px) 580px, (max-width: 1040px) 52vw, 532px'
        : '(max-width: 680px) calc(100vw - 84px), 575px'} />
    <figcaption className="fine-print">
      <a href={photo.source} referrerPolicy="no-referrer" aria-label={cover ? `Foto de ${credit}` : undefined}>{cover ? credit : `Foto de ${credit}`}</a>
      <a href={photo.licenseUrl} referrerPolicy="no-referrer">{photo.license}</a>
    </figcaption>
  </figure>
}

export function MiIglesia({ directory }) {
  const router = useRouter()
  const initialParams = useSearchParams()
  // Change the screen and its focus target together during a browser traversal.
  const [{ view, slug: selected, demo }, setRoute] = useState(() => viewerRoute(initialParams))
  const [detailOrigin, setDetailOrigin] = useState(null)
  const [favorite, setFavorite] = useState('national-city')
  const [search, setSearch] = useState('')
  const [streamSearch, setStreamSearch] = useState('')
  const [country, setCountry] = useState('')
  const [mapChurchSlug, setMapChurchSlug] = useState(null)
  const [mapVisible, setMapVisible] = useState(true)
  const [directoryPage, setDirectoryPage] = useState(null)
  const [now, setNow] = useState(null)
  const [announcement, setAnnouncement] = useState('')
  const heading = useRef(null)
  const dialog = useRef(null)
  const moveFocus = useRef(false)
  const focusTarget = useRef(null)
  const mapCamera = useRef(null)
  const churches = demo ? demoChurches : directory.churches
  const countries = useMemo(() => [...new Set(churches.map(item => item.country_code).filter(Boolean))]
    .sort((a, b) => countryNames.of(a).localeCompare(countryNames.of(b), 'es')), [churches])
  const selectedCountry = countries.includes(country) ? country : ''
  const directoryKey = JSON.stringify([search, selectedCountry, mapChurchSlug])
  const directoryLimit = directoryPage?.key === directoryKey ? directoryPage.limit : directoryPageSize
  const homeChurch = churches.find(church => church.slug === (demo ? 'national-city' : favorite)) ?? (demo ? demoChurches[0] : churches[0])
  const church = view === 'detail' ? churches.find(item => item.slug === selected) : homeChurch
  const filtered = useMemo(() => {
    if (mapChurchSlug) return churches.filter(item => item.slug === mapChurchSlug)
    return churches.filter(item => (!selectedCountry || item.country_code === selectedCountry) &&
      matchesSearch(churchSearchText(item), search))
      .sort((a, b) => a.name.localeCompare(b.name, 'es'))
  }, [churches, search, selectedCountry, mapChurchSlug])
  const mappedCount = filtered.filter(hasMapPoint).length
  const viewingResults = demo || view !== 'streams' ? [] : [
    ...churches.flatMap(item => {
      const fields = churchSearchText(item)
      const groups = new Set()
      return rankedWatchLinks(item.destinations, now).flatMap(link => {
        const group = viewingGroup(link, now)
        if (groups.has(group) || !matchesSearch([
          ...fields, viewingLabel(link), platforms[link.provider], link.publisher,
        ], streamSearch)) return []
        groups.add(group)
        return [{ group, link, name: item.name, region: item.region, favorite: item.slug === favorite }]
      })
    }).sort((a, b) => Number(b.favorite) - Number(a.favorite) || a.name.localeCompare(b.name, 'es')),
    ...rankedWatchLinks(directory.broadcasts.filter(link => matchesSearch([
      link.publisher, viewingLabel(link), platforms[link.provider],
    ], streamSearch)), now).map(link => ({ group: viewingGroup(link, now), link, name: link.publisher })),
  ]
  const liveResults = viewingResults.filter(result => result.group === 'live')
  const publicLinks = viewingResults.filter(result => result.group === 'link')
    .sort((a, b) => Number(Boolean(b.favorite)) - Number(Boolean(a.favorite)) ||
      Number(b.link.kind === 'broadcast_page') - Number(a.link.kind === 'broadcast_page'))
  const recordings = viewingResults.filter(result => result.group === 'recording')
  const renderViewingResult = ({ link, name, region, favorite }) => <Destination key={link.id} link={link} name={name} region={region} favorite={favorite} now={now} />
  const links = rankedWatchLinks(church?.destinations, now)
  const primary = links[0]
  const primaryLive = primary && liveNow(primary, now)
  const primaryRecording = primary?.state === 'ended' && primary.kind === 'watch'
  const recordingContext = primaryRecording && [platforms[primary.provider],
    primary.label?.replace(/^(ver )?grabación(?:\s*·\s*|$)/i, ''),
  ].filter(Boolean).join(' · ')
  const website = church?.destinations?.find(link => link.kind === 'official_site')
  const photo = church && !demo ? churchPhotoFor(church) : null
  const directions = !demo && church?.address && ['street', 'parcel', 'building'].includes(church.precision)
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(church.address)}`
    : null

  useEffect(() => {
    try { setFavorite(localStorage.getItem('mi-iglesia-favorite') || 'national-city') } catch {}
    setDetailOrigin(window.history.state?.miIglesiaOrigin ?? null)
  }, [])

  useEffect(() => {
    function restoreNavigation(event) {
      const next = viewerRoute(new URLSearchParams(window.location.search))
      if (view === next.view && selected === next.slug && demo === next.demo) return
      moveFocus.current = true
      focusTarget.current = view === 'detail' && detailOrigin?.view === next.view ? detailOrigin.resultId : null
      setDetailOrigin(event.state?.miIglesiaOrigin ?? null)
      setRoute(next)
    }
    window.addEventListener('popstate', restoreNavigation)
    return () => window.removeEventListener('popstate', restoreNavigation)
  }, [view, selected, demo, detailOrigin])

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
      const target = focusTarget.current && document.getElementById(focusTarget.current)
      const nextFocus = target || heading.current
      nextFocus?.focus()
      focusTarget.current = null
      moveFocus.current = false
    }
  }, [view, selected, demo])

  function go(next, { slug = null, nextDemo = demo, origin = null, replace = false } = {}) {
    if (next === view && slug === selected && nextDemo === demo) return
    moveFocus.current = true
    focusTarget.current = null
    setDetailOrigin(origin)
    const route = { view: next, slug, demo: nextDemo }
    const href = viewerHref(window.location.href, route)
    window.history[replace ? 'replaceState' : 'pushState'](origin ? { miIglesiaOrigin: origin } : null, '', href)
    setRoute(route)
  }

  function openChurch(slug, resultId = null) {
    go('detail', { slug, origin: { view, resultId } })
  }

  function returnFromChurch() {
    if (detailOrigin) window.history.back()
    else go('map', { replace: true })
  }

  function toggleDemo() {
    go('home', { nextDemo: !demo })
    clearMapFilters()
    setStreamSearch('')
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
      ? <Action href={primary.url} icon={primary.kind === 'join' ? 'video' : primaryLive || primary.kind === 'watch' ? 'play' : 'globe'}>{primaryLive ? 'Ver en vivo' : primaryRecording ? 'Ver grabación' : viewingLabel(primary)}</Action>
      : website
        ? <Action href={website.url} icon="globe">{website.label ?? 'Sitio de la iglesia'}</Action>
        : <Action onClick={() => go('streams')}>Buscar transmisiones</Action>
  const shellClass = view === 'map' ? ' wide' : view === 'home' ? ' home-shell' : ''

  return <>
    <header className="app-header">
      <span className="brand-icon"><BrandMark /></span>
      <div className="brand-text"><span className="wordmark">Mi Iglesia</span><span className="eyebrow">La Luz del Mundo</span></div>
    </header>
    <main className={`main${shellClass}`}>
      {demo && <div className="demo-banner"><span>Modo de prueba</span><button type="button" onClick={toggleDemo}>Salir</button></div>}
      {view === 'home' && <>
        <section className="hero glass home-hero">
          {photo ? <VenuePhoto photo={photo} cover /> : <div className="hero-art hero-art-brand"><span className="hero-mark"><BrandMark /></span></div>}
          <div className="hero-content">
            {church && <div className="favorite-tag"><Icon name={demo || church.slug === favorite ? 'star' : 'church'} /> {demo || church.slug === favorite ? 'Mi iglesia' : 'Congregación'}</div>}
            <h1 tabIndex={-1} ref={heading}>{church?.name ?? 'Directorio'}</h1>
            {church && <p className="subtitle">{church.region || church.locality}</p>}
            {(demo || primaryLive) && <Status church={church} now={now} demo={demo} />}
            <div className="stack">
              {churchAction}
              {recordingContext && <p className="watch-context">{recordingContext}</p>}
              {church && <button type="button" className="text-action home-details" onClick={() => openChurch(church.slug)}>Ver detalles <Icon name="next" /></button>}
            </div>
            {!church && directory.unavailable && <p className="notice">El directorio no está disponible por ahora.</p>}
          </div>
        </section>
        <button type="button" className="church-row home-directory" onClick={() => go('map')}>
          <span className="row-icon"><Icon name="pin" /></span>
          <span className="row-copy"><strong>Buscar una iglesia</strong></span>
          <Icon name="next" />
        </button>
        <details className="footer-line">
          <summary>Directorio independiente</summary>
          {!demo && <button type="button" className="text-action" onClick={toggleDemo}>Probar la demostración</button>}
        </details>
      </>}
      {view === 'map' && <>
        <h1 tabIndex={-1} ref={heading}>Iglesias del mundo</h1>
        <div className="directory-filters">
          <SearchField label="Buscar ciudad o iglesia" value={search} onChange={value => {
            setSearch(value)
            setMapChurchSlug(null)
          }} />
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
        </div>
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
          <ChurchMap churches={filtered} onSelect={openChurch} favorite={demo ? 'national-city' : favorite} now={now} demo={demo} camera={mapCamera} />
          <p className="fine-print map-hint">Toca un número para acercarte o un pin para ver la iglesia.</p>
        </>}
        {mapVisible && filtered.length > 0 && mappedCount === 0 && <p className="notice">Las ubicaciones están por confirmar. Consulta la lista.</p>}
        {filtered.length ? <Results key={directoryKey} items={filtered} pageSize={directoryPageSize}
          limit={directoryLimit} onLimitChange={limit => setDirectoryPage({ key: directoryKey, limit })}
          moreLabel="Mostrar más iglesias" render={item => {
            const id = `directory-result-${item.slug}`
            return <ChurchRow key={item.slug} id={id} church={item} onSelect={slug => openChurch(slug, id)}
              now={now} demo={demo} favorite={demo ? 'national-city' : favorite} />
          }} />
          : <p className="notice">{directory.unavailable && !demo ? 'El directorio no está disponible por ahora.' : search.trim() ? 'No encontramos iglesias para esta búsqueda.' : 'Aún no hay congregaciones verificadas.'}</p>}
      </>}
      {view === 'streams' && <>
        <h1 tabIndex={-1} ref={heading}>Transmisiones</h1>
        {demo ? <section className="watch-section">
          <h2>Iglesias</h2>
          <Results items={churches.filter(item => item.demoLive)} pageSize={5} moreLabel="Mostrar más iglesias"
            render={item => <ChurchRow key={item.slug} church={item} onSelect={openChurch} now={now} demo favorite={favorite} />} />
        </section> : <>
          <SearchField label="Buscar iglesia, ciudad, canal o video" placeholder="Buscar iglesia o video" value={streamSearch} onChange={setStreamSearch} />
          <section className={`watch-section glass live-panel${liveResults.length ? ' has-live' : ''}`}>
            <div className="live-heading"><span className="row-icon"><Icon name="video" /></span><h2>En vivo ahora</h2></div>
            {liveResults.length ? <Results key={streamSearch} items={liveResults} pageSize={5} moreLabel="Mostrar más en vivo" render={renderViewingResult} />
              : <p className="live-note" role="status">{directory.unavailable ? 'Estado en vivo no disponible por ahora.' : streamSearch.trim()
                ? 'Sin transmisiones en vivo confirmadas para esta búsqueda.' : 'Sin transmisiones en vivo confirmadas.'}</p>}
          </section>
          {!!publicLinks.length && <section className="watch-section">
            <h2>Canales y enlaces</h2>
            <Results key={streamSearch} items={publicLinks} pageSize={5} moreLabel="Mostrar más enlaces" render={renderViewingResult} />
          </section>}
          {!!recordings.length && <details key={streamSearch} className="watch-section recordings" open={Boolean(streamSearch.trim())}>
            <summary>Grabaciones</summary>
            <Results items={recordings} pageSize={5} moreLabel="Mostrar más grabaciones" render={renderViewingResult} />
          </details>}
          {!directory.unavailable && streamSearch.trim() && !viewingResults.length && <p className="notice" role="status">No encontramos enlaces para esta búsqueda.</p>}
        </>}
      </>}
      {view === 'detail' && church && <>
        <button type="button" className="text-action back" onClick={returnFromChurch}><Icon name="back" /> Volver</button>
        <section className="hero glass detail">
          <h1 tabIndex={-1} ref={heading}>{church.name}</h1>
          <p className="subtitle">{church.region || church.locality}</p>
          {church.address && <p className="address">{church.address}</p>}
          {church.precision === 'locality' && <p className="fine-print">Área aproximada · {church.locality}{!church.address && ' · Dirección por confirmar'}</p>}
          {church.precision === 'street' && <p className="fine-print">Ubicación aproximada en el mapa{!church.address && ' · Dirección por confirmar'}</p>}
          {!hasMapPoint(church) && <p className="fine-print">Ubicación por confirmar</p>}
          {(demo || primaryLive) && <Status church={church} now={now} demo={demo} />}
          <div className="stack">
            {churchAction}
            {recordingContext && <p className="watch-context">{recordingContext}</p>}
            {!demo && <button type="button" className="text-action" onClick={saveFavorite}>
              <Icon name={favorite === church.slug ? 'check' : 'star'} />
              {favorite === church.slug ? 'Mi iglesia guardada' : 'Guardar mi iglesia'}
            </button>}
            {primary && website && <Action href={website.url} icon="globe" secondary>{website.label ?? 'Sitio de la iglesia'}</Action>}
            {directions && <Action href={directions} icon="pin" secondary>Cómo llegar</Action>}
            {hasMapPoint(church) &&
              <button type="button" className="text-action" onClick={showChurchOnMap}><Icon name="pin" /> Ver en el mapa</button>}
          </div>
          {links.length > 1 && <div className="church-list">{links.slice(1).map(link => <Destination key={link.id} link={link} now={now} />)}</div>}
          {!!church.schedules?.length && <section className="schedule">
            <h2>Horarios habituales</h2>
            <ul>{church.schedules.map(rule => <li key={rule.id}><Icon name="clock" /><span>{dayNames[rule.weekday - 1]} · {rule.time} · {rule.name}</span></li>)}</ul>
          </section>}
          {photo && <VenuePhoto photo={photo} />}
          {!!church.sources?.length && <details className="source-link">
            <summary>Fuentes</summary>
            <ul>{church.sources.map(source => <li key={source.url}><a href={source.url} referrerPolicy="no-referrer">{source.name}</a></li>)}</ul>
          </details>}
        </section>
      </>}
      {view === 'detail' && !church && <>
        <h1 tabIndex={-1} ref={heading}>Congregación no disponible</h1>
        <p className="subtitle">Vuelve al directorio.</p>
        <button type="button" className="text-action back" onClick={returnFromChurch}><Icon name="back" /> Volver</button>
      </>}
      <dialog ref={dialog} className="glass" aria-labelledby="demo-title" aria-describedby="demo-description"><div className="hero-art"><Icon name="video" /></div><h2 id="demo-title">¡Lista para entrar!</h2><p id="demo-description" className="subtitle">Esto es una demostración.</p><form method="dialog"><button className="action primary" autoFocus><Icon name="back" /> Volver</button></form></dialog>
      <div className="sr-only" aria-live="polite">{announcement}</div>
    </main>
    <nav aria-label="Navegación principal" className="glass bottom-nav">
      {nav.map(([key, label, icon]) => <button type="button" key={key} aria-current={(view === key || (view === 'detail' && (detailOrigin?.view ?? 'map') === key)) ? 'page' : undefined} onClick={() => go(key)}><Icon name={icon} />{label}</button>)}
    </nav>
  </>
}
