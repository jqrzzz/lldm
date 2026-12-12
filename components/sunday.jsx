'use client'

import { useState } from 'react'
import { Icon } from './icons'
import { channelShortcut } from '../lib/playback.mjs'
import { serviceCalendar } from '../lib/service-times.mjs'
import { liveNow, rankedWatchLinks } from '../lib/viewer.mjs'

const time = new Intl.DateTimeFormat('es-MX', { hour: 'numeric', minute: '2-digit', hour12: true })
const date = new Intl.DateTimeFormat('es-MX', { weekday: 'short', day: 'numeric', month: 'short' })

function serviceTime(start) {
  return time.format(start).replace(/[\s.]/g, '').replace(/(am|pm)$/i, ' $1').toUpperCase()
}

function ServiceTime({ start }) {
  return <time className="service-time" dateTime={new Date(start).toISOString()}>
    <span>{date.format(start).replaceAll('.', '').replace(' de ', ' ')}</span>
    <strong>{serviceTime(start)}</strong>
  </time>
}

function Reminder({ service }) {
  const [saved, setSaved] = useState(false)
  function download() {
    const calendar = serviceCalendar(service, window.location.origin)
    if (!calendar) return
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([calendar], { type: 'text/calendar;charset=utf-8' }))
    link.download = 'servicio-dominical.ics'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 30000)
    setSaved(true)
  }
  return <>
    <button className="text-action" type="button" onClick={download}>
      <Icon name="addCalendar" /> Recordarme
    </button>
    {saved && <p className="fine-print" role="status">Guarda el archivo en tu calendario para recibir el aviso 10 minutos antes.</p>}
  </>
}

export function SundayPreview({ services, now, openChurch, seeAll }) {
  const linked = services.filter(({ church }) => church.destinations?.some(link =>
    ['channel', 'broadcast_page'].includes(link.kind) || liveNow(link, now)))
  const upcoming = linked.length ? linked : services
  return <section className="sunday-preview">
    <div className="agenda-heading"><Icon name="calendar" /><h2>Servicios dominicales</h2></div>
    <p className="fine-print">{linked.length ? 'Iglesias con canal · Tu hora local' : 'Horarios presenciales en tu hora local'}</p>
    <div className="agenda-rows">
      {upcoming.slice(0, 3).map(({ church, rule, startsAt }) => <button type="button"
        className="agenda-row" key={church.slug + rule.id} onClick={() => openChurch(church.slug)}>
        <ServiceTime start={startsAt} />
        <span className="row-copy">
          <strong>{church.name}</strong><span>{church.region || church.locality}</span>
        </span>
        <Icon name="next" />
      </button>)}
      {!services.length && <p className="fine-print">{now ? 'No hay horarios publicados.' : 'Calculando tu hora local…'}</p>}
    </div>
    <button type="button" className="text-action" onClick={seeAll}>Ver todos los horarios <Icon name="arrow" /></button>
  </section>
}

export function SundayGuide({ services, now, heading, openChurch, watch, showStreams }) {
  const [withChannel, setWithChannel] = useState(false)
  const rows = services.map(service => {
    const links = rankedWatchLinks(service.church.destinations, now)
    const live = links.find(link => liveNow(link, now))
    const channel = links.find(link => link.kind === 'channel' || link.kind === 'broadcast_page')
    return { service, live, channel }
  }).filter(row => !withChannel || row.channel || row.live)
  return <>
    <h1 ref={heading} tabIndex={-1}>Servicios dominicales</h1>
    <p className="subtitle">Horarios presenciales en la hora de tu dispositivo. El horario no confirma una transmisión.</p>
    <div className="chips filters" role="group" aria-label="Filtrar horarios">
      <button type="button" aria-pressed={!withChannel} onClick={() => setWithChannel(false)}>Todos</button>
      <button type="button" aria-pressed={withChannel} onClick={() => setWithChannel(true)}>Con canal</button>
    </div>
    <div className="agenda-full">
      {rows.map(({ service, live, channel }) => {
        const { church, rule, startsAt } = service
        const id = 'service-' + church.slug + '-' + rule.id
        return <article key={id} className="service-card">
          <button id={id} type="button" className="agenda-row" onClick={() => openChurch(church.slug, id)}>
            <ServiceTime start={startsAt} />
            <span className="row-copy">
              <strong>{church.name}</strong>
              <span>{church.region || church.locality}</span>
              <span>{rule.name} · {rule.time} en la iglesia</span>
            </span>
            <Icon name="next" />
          </button>
          <div className="service-actions">
            {live ? <a className="watch-now" href={live.url} referrerPolicy="no-referrer"
              onClick={event => watch(event, live, church.name)}><Icon name="play" /> Ver en vivo</a>
              : channel ? <a href={channelShortcut(channel)} className="text-action" referrerPolicy="no-referrer">
                <Icon name="broadcast" /> Consultar canal</a> : <span className="in-person">Presencial</span>}
            {startsAt > now + 600000 && <Reminder key={startsAt} service={service} />}
          </div>
        </article>
      })}
      {!rows.length && <p role="status" className="notice">{now ? 'Sin horarios publicados para esta selección.' : 'Calculando tu hora local…'}</p>}
    </div>
    <button type="button" className="text-action all-services" onClick={showStreams}>Ver todos los canales <Icon name="arrow" /></button>
  </>
}
