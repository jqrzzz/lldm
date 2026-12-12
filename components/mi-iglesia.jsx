'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { LiveHero, Refresh, YouTubeSearch } from './live-hero'
import { Radio, VideoDialog } from './player'
import { useLiveDirectory } from './use-live-directory'
import { SundayGuide, SundayPreview } from './sunday'
import { upcomingServices } from '../lib/service-times.mjs'
import { embeddedVideo } from '../lib/playback.mjs'
import { Alerts } from './alerts'
import { useZoom, ZoomDialog } from './zoom'
import { Icon } from './icons'
import { BrandMark } from './brand-mark'
import { demoChurches } from '../lib/demo.mjs'
import { churchPhotoFor } from '../lib/directory-data/church-photos.mjs'
import { distanceKm, hasMapPoint, isChurchLive, liveNow, rankedWatchLinks, searchKey, viewerHref, viewerRoute } from '../lib/viewer.mjs'

const ChurchMap = dynamic(() => import('./church-map'), {
  ssr: false,
  loading: () => <div className="map-frame map-fallback" role="status"><Icon name="globe" />Cargando mapa…</div>,
})
const nav = [['home', 'Inicio', 'home'], ['streams', 'En vivo', 'broadcast'], ['schedule', 'Horarios', 'calendar'], ['map', 'Mapa', 'map']]
const directoryPageSize = 24
const platforms = { youtube: 'YouTube', facebook: 'Facebook', website: 'Sitio web', zoom: 'Zoom' }
const dayNames = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']
const countryNames = new Intl.DisplayNames(['es'], { type: 'region' })
const watchLabels = { join: 'Entrar a Zoom', watch: 'Abrir video', broadcast_page: 'Página de transmisiones', channel: 'Abrir canal' }

const featuredIds = ['lldm-youtube', 'centenario-facebook-broadcasts', 'us-tx-houston-central-youtube', 'us-ny-uniondale-broadcasts']
const numberFormat = new Intl.NumberFormat('es-MX')
const byName = new Intl.Collator('es')
const platformIcon = { zoom: 'video', website: 'globe', facebook: 'facebook', youtube: 'youtube' }

function viewingLabel(link) {
  if (link.kind === 'join' && link.provider === 'zoom') return 'Entrar a Zoom'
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
    ? <a className={className} href={href} onClick={onClick} referrerPolicy="no-referrer">{contents}</a>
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

function ChurchRow({ church, onSelect, favorite, demo, now, id, distance, hasZoom }) {
  return <button id={id} className="church-row" type="button" onClick={() => onSelect(church.slug)}>
    <span className="row-icon"><Icon name={church.slug === favorite ? 'star' : 'church'} /></span>
    <span className="row-copy">
      <strong>{church.name}</strong>
      <span>{distance != null && <>{numberFormat.format(Math.round(distance))} km · </>}{church.region || church.locality}</span>
      {hasZoom && <span className="zoom-label">Zoom guardado</span>}
      <Status church={church} now={now} demo={demo} />
    </span>
    <Icon name="next" />
  </button>
}

function Destination({ link, now, name, region, saved, onSave, watch }) {
  const live = liveNow(link, now)
  const provider = platforms[link.provider]
  const caption = live ? link.confirmation === 'host' ? 'En vivo · Confirmado por el equipo' : 'En vivo' : link.kind === 'join' || link.kind === 'watch' ? viewingLabel(link) : region
  return <div className={`destination${live ? ' destination-live' : ''}`}>
    <a className="church-row" href={link.url} referrerPolicy="no-referrer" rel="noreferrer"
      onClick={event => watch(event, link, name || viewingLabel(link))}>
      <span className={`row-icon provider-${link.provider}`}><Icon name={live ? 'play' : platformIcon[link.provider] || 'globe'} /></span>
      <span className="row-copy">
        <strong>{name ?? viewingLabel(link)}</strong>
        <span>{[provider, name && caption].filter(Boolean).join(' · ')}</span>
      </span>
      {!onSave && <Icon name="next" />}
    </a>
    {onSave && <button type="button" className="star-button" aria-pressed={saved}
      aria-label={`${saved ? 'Quitar de Inicio' : 'Guardar en Inicio'} · ${name} · ${provider}`}
      title={saved ? 'Quitar de Inicio' : 'Guardar en Inicio'} onClick={() => onSave(link.id)}><Icon name="star" /></button>}
  </div>
}

function MeetingLinks({ meetings }) {
  return meetings.map(meeting => <a key={meeting.id} className="church-row meeting" href={meeting.url} referrerPolicy="no-referrer" rel="noreferrer">
    <span className="row-icon provider-zoom"><Icon name="video" /></span>
    <span className="row-copy"><strong>Entrar a Zoom</strong><span>{meeting.name}</span></span>
    <Icon name="next" />
  </a>)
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
      const item = list.current?.children[firstNewResult.current]
      const focus = item?.matches('a,button') ? item : item?.querySelector('a,button')
      focus?.focus()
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

function VenuePhoto({ photo }) {
  const credit = photo.author + (photo.year ? ' (' + photo.year + ')' : '')
  return <figure className="venue-photo">
    <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt}
      sizes="(max-width: 680px) calc(100vw - 84px), 650px" />
    <figcaption className="fine-print">
      <a href={photo.source} referrerPolicy="no-referrer">Foto de {credit}</a>
      <a href={photo.licenseUrl} referrerPolicy="no-referrer">{photo.license}</a>
    </figcaption>
  </figure>
}

export function MiIglesia({ directory: initialDirectory }) {
  const [playing, setPlaying] = useState(null)
  const audio = useRef(null)
  const zoom = useZoom()
  const zoomRef = useRef(null)
  const alertsRef = useRef(null)
  const [savedChannels, setSavedChannels] = useState([])
  const [platform, setPlatform] = useState('')
  const [mapFilter, setMapFilter] = useState('')
  const [nearby, setNearby] = useState(null)
  const [locationNote, setLocationNote] = useState('')
  const locationRequest = useRef(0)
  const initialParams = useSearchParams()
  // Change the screen and its focus target together during a browser traversal.
  const [{ view, slug: selected, demo }, setRoute] = useState(() => viewerRoute(initialParams))
  const feed = useLiveDirectory(initialDirectory, demo)
  const { directory } = feed
  const [detailOrigin, setDetailOrigin] = useState(null)
  const [favorite, setFavorite] = useState(null)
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
  const services = useMemo(() => upcomingServices(churches, now), [churches, now])
  const nearService = !demo && services.find(({ church, isNear }) => isNear && church.destinations?.some(link =>
    link.kind === 'channel' || link.kind === 'broadcast_page'))
  const countries = useMemo(() => [...new Set(churches.map(item => item.country_code).filter(Boolean))]
    .sort((a, b) => countryNames.of(a).localeCompare(countryNames.of(b), 'es')), [churches])
  const selectedCountry = countries.includes(country) ? country : ''
  const directoryKey = JSON.stringify([search, selectedCountry, mapChurchSlug, mapFilter, Boolean(nearby)])
  const directoryLimit = directoryPage?.key === directoryKey ? directoryPage.limit : directoryPageSize
  const homeChurch = churches.find(church => church.slug === (demo ? 'national-city' : favorite)) ?? null
  const church = view === 'detail' ? churches.find(item => item.slug === selected) : homeChurch
  const meetings = demo ? [] : zoom.meetings
  const linkedMeetings = meetings.filter(meeting => meeting.slug === church?.slug)
  const zoomChurches = useMemo(() => new Set(zoom.meetings.map(meeting => meeting.slug)), [zoom.meetings])
  const liveSlugs = useMemo(() => new Set(churches.filter(item => isChurchLive(item, now, demo)).map(item => item.slug)), [churches, now, demo])
  const filtered = useMemo(() => {
    if (mapChurchSlug) return churches.filter(item => item.slug === mapChurchSlug)
    const results = churches.filter(item => {
      if (selectedCountry && item.country_code !== selectedCountry) return false
      if (mapFilter === 'live' && !liveSlugs.has(item.slug)) return false
      if (mapFilter === 'channel' && !item.destinations?.some(link => ['channel', 'broadcast_page', 'join'].includes(link.kind) || liveNow(link, now))) return false
      if (mapFilter === 'zoom' && !zoomChurches.has(item.slug) && !item.destinations?.some(link => link.kind === 'join')) return false
      return !search.trim() || matchesSearch(churchSearchText(item), search)
    })
    if (nearby) return results.filter(hasMapPoint)
      .sort((a, b) => distanceKm(nearby, a) - distanceKm(nearby, b)).slice(0, 12)
    return results.sort((a, b) => Number(liveSlugs.has(b.slug)) - Number(liveSlugs.has(a.slug)) ||
      byName.compare(a.name, b.name))
  }, [churches, search, selectedCountry, mapChurchSlug, mapFilter, nearby, liveSlugs, zoomChurches, now])
  const mappedCount = filtered.filter(hasMapPoint).length
  const viewingResults = useMemo(() => {
    if (demo) return []
    const collect = (links, item) => rankedWatchLinks(links, now).map(link => ({
      group: viewingGroup(link, now), link, name: item?.name ?? link.publisher, region: item?.region,
      slug: item?.slug, fields: item ? churchSearchText(item) : [],
    }))
    return [...churches.flatMap(item => collect(item.destinations, item)), ...collect(directory.broadcasts)]
  }, [churches, demo, directory.broadcasts, now])
  const allLive = viewingResults.filter(result => result.group === 'live')
    .sort((a, b) => Number(b.slug === favorite) - Number(a.slug === favorite))
  const firstLive = allLive[0]
  const landmark = firstLive ? churches.find(item => item.slug === firstLive.slug)
    : churches.find(item => item.slug === 'mx-guadalajara-hermosa-provincia')
  const heroPhoto = !demo && landmark && churchPhotoFor(landmark)
  const matching = view !== 'streams' ? [] : viewingResults.filter(({ link, fields }) =>
    (!platform || platform === link.provider) &&
    (!streamSearch.trim() || matchesSearch([...fields, viewingLabel(link), platforms[link.provider], link.publisher], streamSearch)))
  const liveResults = matching.filter(result => result.group === 'live')
  const channelRank = ({ slug, link }) => {
    if (savedChannels.includes(link.id)) return -3
    if (slug === favorite) return -2
    if (link.kind === 'join') return -1
    const index = featuredIds.indexOf(link.id)
    return index < 0 ? featuredIds.length : index
  }
  const publicLinks = (view === 'home' ? viewingResults : matching).filter(result => result.group === 'link')
    .sort((a, b) => channelRank(a) - channelRank(b) || byName.compare(a.name, b.name))
  const recordings = matching.filter(result => result.group === 'recording')
    .sort((a, b) => Number(b.slug === favorite) - Number(a.slug === favorite) || byName.compare(a.name, b.name))
  const savedCount = publicLinks.filter(({ link }) => savedChannels.includes(link.id)).length
  const mapOptions = [['', 'Todas'], ['live', 'En vivo']]
  if (!demo) {
    mapOptions.push(['channel', 'Con canal'])
    if (meetings.some(meeting => meeting.slug) || churches.some(item => item.destinations?.some(link => link.kind === 'join'))) {
      mapOptions.push(['zoom', 'Zoom'])
    }
  }
  const renderViewingResult = ({ link, name, region, group }) => <Destination key={link.id} watch={watch} link={link} name={name}
    region={region} saved={savedChannels.includes(link.id)} onSave={group === 'link' ? toggleChannel : null} now={now} />
  const matchingMeetings = meetings.filter(item => (!platform || platform === 'zoom') && matchesSearch([item.name, 'Zoom'], streamSearch))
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
    try { setFavorite(localStorage.getItem('mi-iglesia-favorite')) } catch {}
    try {
      const channels = JSON.parse(localStorage.getItem('mi-iglesia-channels'))
      if (Array.isArray(channels)) setSavedChannels(channels.filter(id => typeof id === 'string'))
    } catch {}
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
    let timer
    function update() {
      const time = Date.now()
      setNow(time)
      timer = window.setTimeout(update, 60000 - time % 60000 + 10)
    }
    function resume() {
      window.clearTimeout(timer)
      update()
    }
    update()
    window.addEventListener('pageshow', resume)
    document.addEventListener('visibilitychange', resume)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pageshow', resume)
      document.removeEventListener('visibilitychange', resume)
    }
  }, [directory])

  useEffect(() => {
    if (moveFocus.current) {
      const target = focusTarget.current && document.getElementById(focusTarget.current)
      const nextFocus = target || heading.current
      if (!target) window.scrollTo(0, 0)
      nextFocus?.focus({ preventScroll: !target })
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

  function watch(event, link, name) {
    if (!embeddedVideo(link) || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    audio.current?.pause()
    setPlaying({ link, name })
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
    setPlatform('')
    setMapVisible(true)
  }

  function toggleChannel(id) {
    const saved = savedChannels.includes(id)
    const next = saved ? savedChannels.filter(key => key !== id) : [...savedChannels, id]
    setSavedChannels(next)
    try {
      localStorage.setItem('mi-iglesia-channels', JSON.stringify(next))
      setAnnouncement(saved ? 'Canal quitado de Inicio' : 'Canal guardado en Inicio')
    } catch { setAnnouncement('Cambio disponible hasta cerrar la aplicación') }
  }

  function locate() {
    const request = ++locationRequest.current
    if (nearby) {
      setNearby(null)
      setLocationNote('')
      return
    }
    const failed = () => {
      if (request === locationRequest.current) setLocationNote('No se pudo obtener tu ubicación. Busca tu ciudad o permite el acceso a la ubicación.')
    }
    if (!navigator.geolocation) return failed()
    setLocationNote('Buscando tu ubicación…')
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (request !== locationRequest.current) return
      setNearby({ latitude: coords.latitude, longitude: coords.longitude })
      setLocationNote('Distancias aproximadas en línea recta. Tu ubicación no se guarda.')
      setSearch('')
      setCountry('')
      setMapChurchSlug(null)
    }, failed, { timeout: 9000, maximumAge: 60000 })
  }

  function clearMapFilters() {
    locationRequest.current++
    setMapFilter('')
    setNearby(null)
    setLocationNote('')
    setSearch('')
    setCountry('')
    setMapChurchSlug(null)
  }

  function showChurchOnMap() {
    clearMapFilters()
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

  function showStreams() {
    setPlatform('')
    setStreamSearch('')
    go('streams')
  }

  const openZoom = () => zoomRef.current?.showModal()
  const openAlerts = () => alertsRef.current?.showModal()
  const churchAction = demo && church?.demoLive
    ? <Action icon="video" onClick={() => dialog.current.showModal()}>Entrar</Action>
    : primary
      ? <Action href={primary.url} onClick={event => watch(event, primary, church.name)} icon={primary.kind === 'join' ? 'video' : primaryLive || primary.kind === 'watch' ? 'play' : 'globe'}>{primary.kind === 'join' ? 'Entrar a Zoom' : primaryLive ? 'Ver en vivo' : primaryRecording ? 'Ver grabación' : viewingLabel(primary)}</Action>
      : website
        ? <Action href={website.url} icon="globe">{website.label ?? 'Sitio de la iglesia'}</Action>
        : <Action onClick={showStreams}>Buscar transmisiones</Action>
  const zoomShortcut = <button type="button" className="church-row zoom-shortcut" onClick={openZoom}>
    <span className="row-icon provider-zoom"><Icon name="video" /></span>
    <span className="row-copy"><strong>Mi Zoom</strong><span>{meetings.length ? 'Administrar reuniones' : 'Agregar invitación'}</span></span>
    <Icon name="next" />
  </button>
  const shellClass = view === 'map' ? ' wide' : view === 'home' ? ' home-shell' : ''

  return <>
    <header className="masthead"><div className="app-header">
      <button type="button" className="brand" onClick={() => go('home')}><BrandMark />
        <span className="brand-text"><span className="wordmark">Mi Iglesia</span><span className="eyebrow">La Luz del Mundo</span></span>
      </button>
      <nav aria-label="Navegación principal" className="bottom-nav">
        {nav.filter(([key]) => !demo || key !== 'schedule').map(([key, label, icon]) => <button type="button" key={key}
          aria-current={(view === key || (view === 'detail' && (detailOrigin?.view ?? 'map') === key)) ? 'page' : undefined}
          onClick={() => go(key)}><Icon name={icon} />{label}
          {key === 'streams' && allLive.length > 0 && <span className="live-dot" aria-label="En vivo" />}</button>)}
      </nav>
      {!demo && <Alerts dialogRef={alertsRef} watch={watch} seeSchedule={() => {
        alertsRef.current.close()
        go('schedule')
      }} church={church} churches={churches} monitoring={(directory.configured || directory.confirmations) && !directory.unavailable}
        live={view === 'streams' || view === 'home' || primaryLive && view === 'detail' ? [] : allLive} />}
    </div></header>
    <main className={`main${shellClass}`}>
      {demo && <div className="demo-banner"><span>Modo de prueba</span><button type="button" onClick={toggleDemo}>Salir</button></div>}
      {view === 'home' && <>
        <div className="landing">
          <div className="landing-main">
            <LiveHero live={firstLive} service={nearService} photo={heroPhoto} feed={feed} watch={watch}
              showStreams={showStreams} heading={heading} demo={demo} enterDemo={() => dialog.current.showModal()} />
            {!demo && <div className="listen"><Radio audioRef={audio} />{zoomShortcut}</div>}
          </div>
          {!demo && <SundayPreview services={services} now={now} openChurch={openChurch} seeAll={() => go('schedule')} />}
        </div>
        {allLive.length > 1 && <section className="watch-section home-live" aria-live="polite">
          <div className="section-bar"><h2><span className="live-dot" />Más transmisiones en vivo</h2>
            <button type="button" className="text-action" onClick={showStreams}>Ver todo <Icon name="arrow" /></button>
          </div>
          <div className="channel-grid">{allLive.slice(1, 5).map(renderViewingResult)}</div>
        </section>}
        {!!meetings.length && <div className="channel-grid my-meetings"><MeetingLinks meetings={meetings} /></div>}
        {!!publicLinks.length && <section className="watch-section featured">
          <div className="section-bar">
            <h2>{savedCount >= 4 ? 'Mis canales' : 'Canales destacados'}</h2>
            <button type="button" className="text-action" onClick={showStreams}>Ver todos <Icon name="arrow" /></button>
          </div>
          <div className="channel-grid">{publicLinks.slice(0, Math.max(4, savedCount)).map(renderViewingResult)}</div>
        </section>}
        <div className="quick-actions">
          {homeChurch && !demo && <button type="button" className="church-row my-church" onClick={() => openChurch(homeChurch.slug)}>
            <span className="row-icon"><Icon name="star" /></span>
            <span className="row-copy"><strong>{homeChurch.name}</strong><span>Mi iglesia · {homeChurch.region}</span></span>
            <Icon name="next" />
          </button>}
          <button type="button" className="church-row home-directory" onClick={() => { clearMapFilters(); setMapVisible(true); go('map') }}>
            <span className="row-icon"><Icon name="map" /></span>
            <span className="row-copy"><strong>Explorar el mapa</strong><span>{churches.length ? numberFormat.format(churches.length) + ' iglesias' : 'Buscar una iglesia'}{countries.length > 1 && ' en ' + countries.length + ' países'}</span></span>
            <Icon name="arrow" />
          </button>
        </div>
        <details className="footer-line">
          <summary>Directorio independiente</summary>
          {!demo && <button type="button" className="text-action" onClick={toggleDemo}>Probar la demostración</button>}
        </details>
      </>}
      {view === 'schedule' && <SundayGuide services={services} now={now} heading={heading}
        openChurch={openChurch} watch={watch} showStreams={showStreams} />}
      {view === 'map' && <>
        <div className="section-bar directory-title">
          <h1 tabIndex={-1} ref={heading}><span className="map-title-prefix">Mapa de </span><span className="map-title-noun">iglesias</span></h1>
          <div className="directory-views" role="group" aria-label="Vista del directorio">
            <button type="button" aria-pressed={mapVisible} onClick={() => setMapVisible(true)}><Icon name="map" /> Mapa</button>
            <button type="button" aria-pressed={!mapVisible} onClick={() => setMapVisible(false)}><Icon name="list" /> Lista</button>
          </div>
        </div>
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
          <div className="chips" role="group" aria-label="Filtrar iglesias">
            {mapOptions.map(([key, label]) =>
              <button type="button" key={key} aria-pressed={mapFilter === key} onClick={() => {
                setMapFilter(key)
                setMapChurchSlug(null)
              }}>
                {key === 'live' && <Icon name="broadcast" />}{label}
              </button>)}
            {!demo && <button type="button" aria-pressed={Boolean(nearby)} onClick={locate}><Icon name="locate" /><span>Cerca<span className="near-suffix"> de mí</span></span></button>}
          </div>
          <div className="directory-summary">
            <p role="status">{numberFormat.format(filtered.length)} {filtered.length === 1 ? 'iglesia' : 'iglesias'}
              {mapVisible && mappedCount !== filtered.length && ` · ${mappedCount} en el mapa`}
            </p>
            {(search || selectedCountry || nearby || mapFilter) && <button type="button" className="text-action" onClick={clearMapFilters}>Quitar filtros</button>}
          </div>
        </div>
        {locationNote && <p className="fine-print" role="status">{locationNote}</p>}
        <div className={mapVisible && mappedCount ? 'map-layout' : 'list-layout'}>
          {mapVisible && mappedCount > 0 && <div className="map-pane">
            <ChurchMap churches={filtered} onSelect={openChurch} favorite={demo ? 'national-city' : favorite} now={now} demo={demo} camera={mapCamera} />
            <p className="fine-print map-hint">Toca un número para acercarte o un pin para ver la iglesia. El brillo verde indica una transmisión en vivo{demo && ' de ejemplo'}.</p>
          </div>}
          {mapVisible && filtered.length > 0 && mappedCount === 0 && <p className="notice">Las ubicaciones están por confirmar. Consulta la lista.</p>}
          {filtered.length ? <Results key={directoryKey} items={filtered} pageSize={directoryPageSize}
            limit={directoryLimit} onLimitChange={limit => setDirectoryPage({ key: directoryKey, limit })}
            moreLabel="Mostrar más iglesias" render={item => {
              const id = `directory-result-${item.slug}`
              return <ChurchRow key={item.slug} id={id} church={item} onSelect={slug => openChurch(slug, id)}
                hasZoom={!demo && zoomChurches.has(item.slug)} distance={nearby ? distanceKm(nearby, item) : null}
                now={now} demo={demo} favorite={demo ? 'national-city' : favorite} />
            }} />
            : <div className="notice">
              <p>{directory.unavailable && !demo ? 'El directorio no está disponible por ahora.'
                : mapFilter === 'live' ? 'No hay iglesias con transmisiones en vivo confirmadas en esta selección.'
                : 'No encontramos iglesias para esta búsqueda.'}</p>
              <button type="button" className="text-action" onClick={mapFilter === 'live' ? showStreams : clearMapFilters}>
                {mapFilter === 'live' ? 'Ver canales y transmisiones' : 'Mostrar todas las iglesias'}</button>
              {mapFilter === 'live' && !demo && <button type="button" className="text-action" onClick={() => {
                clearMapFilters()
                setMapVisible(true)
                go('map', { nextDemo: true })
              }}>Probar el mapa de ejemplo</button>}
            </div>}
        </div>
      </>}
      {view === 'streams' && <>
        <div className="section-bar stream-title">
          <h1 tabIndex={-1} ref={heading}>Transmisiones</h1>
          {!demo && <Refresh feed={feed} />}
        </div>
        {demo ? <section className="watch-section">
          <h2>Iglesias</h2>
          <Results items={churches.filter(item => item.demoLive)} pageSize={5} moreLabel="Mostrar más iglesias"
            render={item => <ChurchRow key={item.slug} church={item} onSelect={openChurch} now={now} demo favorite={favorite} />} />
        </section> : <>
          <SearchField label="Buscar iglesia, ciudad, canal o video" placeholder="Buscar iglesia o video" value={streamSearch} onChange={setStreamSearch} />
          <div className="chips filters" role="group" aria-label="Filtrar por plataforma">
            {[['', 'Todos'], ['zoom', 'Zoom'], ['facebook', 'Facebook'], ['youtube', 'YouTube']].map(([key, label]) =>
              <button key={key} type="button" aria-pressed={platform === key} onClick={() => setPlatform(key)}>{label}</button>)}
          </div>
          <section className={`watch-section glass live-panel${liveResults.length ? ' has-live' : ''}`}>
            <div className="live-heading"><span className="row-icon"><Icon name="video" /></span><h2>En vivo ahora</h2></div>
            {liveResults.length ? <Results key={platform + ":" + streamSearch} items={liveResults} pageSize={5} moreLabel="Mostrar más en vivo" render={renderViewingResult} />
              : <p className="live-note" role="status">{directory.unavailable || feed.error ? 'Estado en vivo no disponible por ahora.' : streamSearch.trim() || platform
                ? 'Sin transmisiones en vivo confirmadas para esta búsqueda.' : 'Sin transmisiones en vivo confirmadas.'}</p>}
            {!liveResults.length && <>
              {(!platform || platform === 'youtube') && <YouTubeSearch />}
              <button className="text-action" type="button" onClick={openAlerts}><Icon name="bell" /> Avisos en vivo</button>
            </>}
            <details className="coverage">
              <summary>¿Qué transmisiones aparecen aquí?</summary>
              <p>{directory.configured
                ? 'Revisamos los canales conectados mientras tienes la aplicación abierta. Algunas iglesias solo publican enlaces.'
                : directory.confirmations
                ? 'El equipo publica los servicios que confirma. Por ahora, los canales no informan automáticamente cuando empiezan.'
                : 'La detección automática aún no está conectada. Puedes consultar los canales directamente.'}
                {' '}Los horarios son presenciales. Los resultados de búsqueda de YouTube son externos.</p>
            </details>
          </section>
          {(!platform || platform === 'zoom') && <div className="church-list stream-zoom">
            <MeetingLinks meetings={matchingMeetings} />
            {zoomShortcut}
          </div>}
          {!!publicLinks.length && <section className="watch-section">
            <h2>Canales y enlaces</h2>
            <p className="fine-print">Toca la estrella para guardar un canal en Inicio.</p>
            <Results key={platform + ":" + streamSearch} items={publicLinks} pageSize={5} moreLabel="Mostrar más enlaces" render={renderViewingResult} />
          </section>}
          {!!recordings.length && <details key={platform + ":" + streamSearch} className="watch-section recordings" open={Boolean(streamSearch.trim())}>
            <summary>Grabaciones</summary>
            <Results items={recordings} pageSize={5} moreLabel="Mostrar más grabaciones" render={renderViewingResult} />
          </details>}
          {!directory.unavailable && streamSearch.trim() && !matching.length && !matchingMeetings.length && <p className="notice" role="status">No encontramos enlaces para esta búsqueda.</p>}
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
            {primaryLive && churchAction}
            <MeetingLinks meetings={linkedMeetings} />
            {!primaryLive && churchAction}
            {recordingContext && <p className="watch-context">{recordingContext}</p>}
            {!demo && <div className="detail-links">
              <button type="button" className="text-action" onClick={openZoom}><Icon name="video" /> Mi Zoom</button>
              <button type="button" className="text-action" onClick={openAlerts}><Icon name="bell" /> Avisos</button>
            </div>}
            {!demo && <button type="button" className="text-action" onClick={saveFavorite}>
              <Icon name={favorite === church.slug ? 'check' : 'star'} />
              {favorite === church.slug ? 'Mi iglesia guardada' : 'Guardar mi iglesia'}
            </button>}
            {primary && website && <Action href={website.url} icon="globe" secondary>{website.label ?? 'Sitio de la iglesia'}</Action>}
            {directions && <Action href={directions} icon="pin" secondary>Cómo llegar</Action>}
            {hasMapPoint(church) &&
              <button type="button" className="text-action" onClick={showChurchOnMap}><Icon name="pin" /> Ver en el mapa</button>}
          </div>
          {links.length > 1 && <div className="church-list">{links.slice(1).map(link => <Destination key={link.id} link={link} now={now} watch={watch} />)}</div>}
          {!!church.schedules?.length && <section className="schedule">
            <h2>Horarios habituales</h2><p className="fine-print">Hora local de la iglesia · Servicios presenciales</p>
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
      {!demo && <VideoDialog video={playing} close={() => setPlaying(null)} />}
      {!demo && <ZoomDialog dialogRef={zoomRef} zoom={zoom} church={view === 'streams' ? null : church} />}
      <dialog ref={dialog} className="glass" aria-labelledby="demo-title" aria-describedby="demo-description"><div className="hero-art"><Icon name="video" /></div><h2 id="demo-title">¡Lista para entrar!</h2><p id="demo-description" className="subtitle">Esto es una demostración.</p><form method="dialog"><button className="action primary" autoFocus><Icon name="back" /> Volver</button></form></dialog>
      <div className="sr-only" aria-live="polite">{announcement}</div>
    </main>
  </>
}
