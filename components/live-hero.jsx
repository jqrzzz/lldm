'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { Icon } from './icons'
import { channelShortcut } from '../lib/playback.mjs'

const labels = { youtube: 'YouTube', facebook: 'Facebook', zoom: 'Zoom', website: 'Sitio web' }
const updated = new Intl.DateTimeFormat('es-MX', { hour: 'numeric', minute: '2-digit' })

export function YouTubeSearch() {
  // YouTube handles its own search and live filter. No returned result
  // can change our live state, map or notifications.
  return <a className="text-action video-search" href="https://www.youtube.com/results?search_query=LLDM+servicio+en+vivo&sp=EgJAAQ%3D%3D" rel="noreferrer">
    <Icon name="youtube" /><span><span className="search-verb">Buscar en </span>YouTube</span><Icon name="external" />
  </a>
}

export function Refresh({ feed }) {
  if (!feed.directory.configured && !feed.directory.confirmations && !feed.error) return null
  const check = feed.checkedAt && !feed.error && !feed.refreshing
  return <button className="refresh" type="button" onClick={feed.refresh} disabled={feed.refreshing}
    aria-label="Actualizar transmisiones" aria-busy={feed.refreshing}>
    <Icon name="refresh" />
    <span aria-live="polite">{feed.refreshing ? 'Buscando…' : feed.error ? 'Reintentar' : check ? updated.format(feed.checkedAt) : 'Actualizar'}</span>
  </button>
}

function Landmark({ photo }) {
  const ref = useRef(null)
  return <>
    <Image className="landmark" src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
      sizes="(max-width: 900px) 100vw, 740px" preload />
    <button className="photo-credit" aria-label="Créditos de la foto" type="button" onClick={() => ref.current.showModal()}>
      <Icon name="info" />
    </button>
    <dialog className="credits" ref={ref} aria-label="Créditos de la foto">
      <h2>{photo.alt}</h2>
      <p><a href={photo.source} rel="noreferrer">Foto de {photo.author}{photo.year && ' (' + photo.year + ')'}</a>
        {' · '}<a href={photo.licenseUrl} rel="noreferrer">{photo.license}</a></p>
      <form method="dialog"><button className="action secondary">Cerrar</button></form>
    </dialog>
  </>
}

export function LiveHero({ live, photo, service, feed, watch, showStreams, heading, demo, enterDemo }) {
  const { link, name, region } = live ?? {}
  const channel = service?.church.destinations.find(item => item.kind === 'channel' || item.kind === 'broadcast_page')
  const status = link ? link.confirmation === 'host' ? 'En vivo · Confirmado por el equipo' : 'En vivo ahora'
    : demo ? 'En vivo · Ejemplo' : 'La Luz del Mundo'
  return <section className={`live-hero${link ? ' is-live' : ''}`}>
    {photo && <Landmark photo={photo} />}
    <div className="hero-text">
      <span className="hero-kicker">{link || demo ? <span className="live-dot" /> : <Icon name="broadcast" />}{status}</span>
      <h1 tabIndex={-1} ref={heading}>{name ?? (demo ? 'National City' : 'Servicios en vivo')}</h1>
      <p aria-live="polite">{link ? [region, labels[link.provider]].filter(Boolean).join(' · ') :
        demo ? 'Transmisión de demostración.' :
        feed.error || feed.directory.unavailable ? 'No se pudieron revisar todos los canales.' :
        channel ? 'Horario de servicio en ' + service.church.name + '. Transmisión sin confirmar.' :
        'Sin transmisiones confirmadas por ahora.'}</p>
      <div className="hero-controls">
        {link ? <a className="watch-now" href={link.url} referrerPolicy="no-referrer" onClick={event => watch(event, link, name)}>
          <Icon name={link.kind === 'join' ? 'video' : 'play'} />{link.kind === 'join' ? 'Entrar a Zoom' : 'Ver en vivo'}
        </a> : demo ? <button className="watch-now" type="button" onClick={enterDemo}>Entrar</button>
          : channel ? <a className="watch-now" href={channelShortcut(channel)} referrerPolicy="no-referrer">
            <Icon name="external" /> Consultar canal</a>
          : <button type="button" className="watch-now" onClick={showStreams}><Icon name="play" /> Ver canales</button>}
        {!demo && (!feed.directory.configured && !feed.directory.confirmations && !feed.error
          ? <YouTubeSearch /> : <Refresh feed={feed} />)}
      </div>
    </div>
  </section>
}
