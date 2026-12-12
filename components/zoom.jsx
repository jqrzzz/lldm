'use client'

import { useEffect, useRef, useState } from 'react'
import { readMeetings, zoomCalendar, zoomInvite } from '../lib/zoom.mjs'
import { Icon } from './icons'
import './zoom.css'

const key = 'mi-iglesia-zoom-v1'

export function useZoom() {
  const [meetings, setMeetings] = useState([])
  const [storage, setStorage] = useState('loading')

  useEffect(() => {
    function refresh(event) {
      if (event?.key && event.key !== key) return
      try {
        setMeetings(readMeetings(localStorage.getItem(key)))
        setStorage('available')
      } catch { setStorage('session') }
    }
    refresh()
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [])

  function update(next) {
    if (storage === 'loading') return false
    if (storage === 'available') {
      try {
        if (next.length) localStorage.setItem(key, JSON.stringify(next))
        else localStorage.removeItem(key)
      } catch { return false }
    }
    setMeetings(next)
    return true
  }

  function save({ name, slug, url }) {
    const id = meetings.find(meeting => meeting.url === url)?.id ?? crypto.randomUUID?.() ?? Date.now().toString(36)
    return update([{ id, name, slug, url }, ...meetings.filter(meeting => meeting.id !== id)])
  }

  return { meetings, storage, save, remove: id => update(meetings.filter(meeting => meeting.id !== id)) }
}

function Invitation({ church, zoom, onSaved, onCancel }) {
  const [text, setText] = useState('')
  const [linked, setLinked] = useState(Boolean(church))
  const [error, setError] = useState('')
  const invitation = useRef(null)
  const name = useRef(null)
  const url = zoomInvite(text)
  const existing = zoom.meetings.find(meeting => meeting.url === url)
  const defaultName = linked ? church.name.slice(0, 100) : existing?.name ?? `Reunión ${zoom.meetings.length + 1}`

  function save(event) {
    event.preventDefault()
    if (!url) {
      setError('Pega un solo enlace de Zoom que empiece con https:// o escribe el ID de 9 a 11 dígitos.')
      invitation.current.focus()
      return
    }
    const slug = church ? (linked ? church.slug : null) : existing?.slug ?? null
    const saved = zoom.save({ name: name.current.value.trim() || defaultName, slug, url })
    if (!saved) {
      setError('No se pudo guardar en este dispositivo. Puedes entrar sin guardar.')
      return
    }
    onSaved()
  }

  return <form className="zoom-form" method="dialog" onSubmit={save} autoComplete="off">
    <label htmlFor="zoom-text">Invitación o ID de Zoom</label>
    <textarea id="zoom-text" ref={invitation} value={text} rows={3} maxLength={12000}
      autoCapitalize="off" autoCorrect="off" spellCheck={false} autoComplete="off"
      placeholder="Pega el mensaje, el enlace o el número de reunión"
      aria-invalid={Boolean(error && !url)} aria-describedby={error ? 'zoom-error' : undefined}
      onChange={event => { setText(event.target.value); setError('') }} />
    {error && <p id="zoom-error" className="zoom-error" role="alert">{error}</p>}
    <label htmlFor="zoom-name">Nombre <span>(opcional)</span></label>
    <input id="zoom-name" ref={name} type="text" maxLength={100} placeholder={defaultName} />
    {church && <label className="zoom-associate">
      <input type="checkbox" checked={linked} onChange={event => setLinked(event.target.checked)} />
      <span>Mostrar en {church.name}</span>
    </label>}
    <p className="zoom-note">Al guardar un enlace, también guardas la clave incluida. Si Zoom te pide una, usa la de tu invitación.</p>
    <button type="submit" className="action zoom-primary" disabled={zoom.storage === 'loading'}>
      {zoom.storage === 'session' ? 'Agregar por ahora' : 'Guardar reunión'}
    </button>
    {url && <a className="text-action" href={url} rel="noreferrer" referrerPolicy="no-referrer">Entrar sin guardar</a>}
    {zoom.meetings.length > 0 && <button type="button" className="text-action" onClick={onCancel}>Cancelar</button>}
  </form>
}

function Reminder() {
  const [status, setStatus] = useState('')

  function download(event) {
    event.preventDefault()
    const { start, weekly } = event.currentTarget.elements
    const calendar = zoomCalendar(start.value, weekly.checked, window.location.origin)
    if (!calendar) {
      setStatus('error')
      start.focus()
      return
    }
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([calendar], { type: 'text/calendar;charset=utf-8' }))
    link.download = 'reunion-zoom.ics'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 30000)
    setStatus('download')
  }

  return <details className="zoom-reminder" name="zoom-reminder">
    <summary className="text-action"><Icon name="clock" />Recordarme</summary>
    <form className="zoom-form" method="dialog" onSubmit={download} onChange={() => setStatus('')}>
      <label>Inicio en tu hora local
        <input type="datetime-local" name="start" required />
      </label>
      <label className="zoom-associate"><input type="checkbox" name="weekly" />Repetir cada semana</label>
      <p className="zoom-note">Agrega el archivo a tu calendario para recibir un aviso 10 minutos antes. La invitación queda fuera del calendario.</p>
      {status === 'error' && <p className="zoom-error" role="alert">Elige una hora válida con más de 10 minutos de anticipación.</p>}
      <button type="submit" className="action secondary">Descargar recordatorio</button>
      {status === 'download' && <p className="zoom-message" role="status">Abre el archivo, guarda la cita en tu calendario y revisa el aviso.</p>}
    </form>
  </details>
}

export function ZoomDialog({ zoom, church, dialogRef }) {
  const [adding, setAdding] = useState(false)
  const [removing, setRemoving] = useState(null)
  const [message, setMessage] = useState('')
  const [formKey, setFormKey] = useState(0)
  const showForm = adding || !zoom.meetings.length
  const firstLink = useRef(null)
  const addButton = useRef(null)

  function remove(id) {
    const removed = zoom.remove(id)
    setMessage(removed ? 'Se quitó la reunión.' : 'No se pudo quitar la reunión de este dispositivo.')
    setRemoving(null)
  }

  useEffect(() => {
    if (!dialogRef.current?.open || removing) return
    if (showForm) dialogRef.current.scrollTop = 0
    else (message ? firstLink : addButton).current?.focus()
  }, [showForm, message, removing, dialogRef])

  return <dialog ref={dialogRef} className="zoom-dialog" aria-labelledby="zoom-title"
    onClose={() => { setFormKey(key => key + 1); setAdding(false); setRemoving(null); setMessage('') }}>
    <header>
      <span className="zoom-camera"><Icon name="video" /></span>
      <h2 id="zoom-title">Mi Zoom</h2>
      <button type="button" className="text-action" onClick={() => dialogRef.current.close()}>Cerrar</button>
    </header>
    <p className="zoom-note">Las invitaciones se guardan solo aquí. Quien use este dispositivo podrá abrirlas. Zoom te dirá si la reunión ya empezó.</p>
    {zoom.storage === 'session' && <p className="zoom-error" role="status">Tu navegador bloquea el almacenamiento. Las reuniones se borrarán al recargar o cerrar la página.</p>}
    <p className="zoom-message" role="status">{message}</p>
    {showForm ? <Invitation key={`${formKey}-${church?.slug}`} church={church} zoom={zoom}
      onCancel={() => setAdding(false)}
      onSaved={() => { setAdding(false); setMessage(zoom.storage === 'session' ? 'Reunión agregada por ahora.' : 'Reunión guardada en este dispositivo.') }} />
      : <>
        <ul className="zoom-list">
          {zoom.meetings.map((meeting, index) => <li key={meeting.id}>
            {removing === meeting.id ? <>
              <strong>¿Quitar {meeting.name}?</strong>
              <div className="zoom-confirm">
                <button type="button" className="text-action" autoFocus onClick={() => setRemoving(null)}>Cancelar</button>
                <button type="button" className="text-action" onClick={() => remove(meeting.id)}>Sí, quitar</button>
              </div>
            </> : <>
              <a href={meeting.url} ref={index === 0 ? firstLink : null} rel="noreferrer" referrerPolicy="no-referrer">
                <strong>{meeting.name}</strong>
                <span className="action zoom-primary"><Icon name="video" />Entrar a Zoom</span>
              </a>
              <div className="zoom-options">
                <Reminder key={formKey} />
                <button type="button" className="text-action" aria-label={`Quitar ${meeting.name}`}
                  onClick={() => { setMessage(''); setRemoving(meeting.id) }}>Quitar</button>
              </div>
            </>}
          </li>)}
        </ul>
        <button type="button" className="action secondary" ref={addButton}
          onClick={() => { setMessage(''); setRemoving(null); setAdding(true) }}>Agregar reunión</button>
      </>}
  </dialog>
}
