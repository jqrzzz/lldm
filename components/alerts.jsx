'use client'

import { useEffect, useState } from 'react'
import { Icon } from './icons'

const scopeKey = 'mi-iglesia-alerts'

async function syncSubscription(method, subscription, church) {
  const response = await fetch('/api/alerts', {
    method, headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ subscription, church }),
    signal: AbortSignal.timeout(12000),
  })
  if (!response.ok || !(await response.json()).ok) throw new Error('Subscription unavailable')
}

function publicKeyBytes(key) {
  return Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/')), letter => letter.charCodeAt(0))
}

export function Alerts({ church, churches, monitoring, dialogRef, watch, seeSchedule, live = [] }) {
  const [registration, setRegistration] = useState(null)
  const [pushKey, setPushKey] = useState(null)
  const [subscription, setSubscription] = useState(null)
  const [scope, setScope] = useState('')
  const [active, setActive] = useState(null)
  const [permission, setPermission] = useState('default')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [ios, setIos] = useState(false)
  const [installed, setInstalled] = useState(false)
  const [prompt, setPrompt] = useState(null)
  const [ready, setReady] = useState(false)
  const [dismissed, setDismissed] = useState('')

  useEffect(() => {
    let disposed = false
    setIos(/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))
    setInstalled(window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone)
    function installable(e) { e.preventDefault(); setPrompt(e) }
    function installed() { setInstalled(true); setPrompt(null) }
    function updatePermission() {
      if ('Notification' in window) setPermission(Notification.permission)
    }
    async function setup() {
      try {
        if (!('serviceWorker' in navigator)) return
        await navigator.serviceWorker.register('/sw.js', { scope: '/' })
        const reg = await navigator.serviceWorker.ready
        if (disposed || !reg.pushManager || !('Notification' in window)) return
        setRegistration(reg)
        const current = await reg.pushManager.getSubscription()
        if (disposed) return
        if (current) {
          setSubscription(current)
          let saved = null
          try { saved = localStorage.getItem(scopeKey) } catch {}
          setActive(saved)
          setScope(saved || '')
        }
        const res = await fetch('/api/alerts', { cache: 'no-store', signal: AbortSignal.timeout(6000) })
        if (!disposed && res.ok) setPushKey((await res.json()).publicKey)
      } catch {
        if (!disposed) setMessage('No se pudieron consultar los avisos. Comprueba tu conexión y vuelve a cargar la página.')
      } finally { if (!disposed) setReady(true) }
    }
    updatePermission()
    setup()
    window.addEventListener('beforeinstallprompt', installable)
    window.addEventListener('appinstalled', installed)
    window.addEventListener('focus', updatePermission)
    return () => {
      disposed = true
      window.removeEventListener('beforeinstallprompt', installable)
      window.removeEventListener('appinstalled', installed)
      window.removeEventListener('focus', updatePermission)
    }
  }, [])

  async function subscribe() {
    setMessage('')
    setBusy(true)
    let created = null
    try {
      const granted = await Notification.requestPermission()
      setPermission(granted)
      if (granted !== 'granted') {
        setMessage('No se activaron los avisos.')
        return
      }
      if (!subscription) {
        created = await registration.pushManager.subscribe({
          userVisibleOnly: true, applicationServerKey: publicKeyBytes(pushKey),
        })
      }
      const push = subscription || created
      await syncSubscription('POST', push, scope || null)
      setSubscription(push)
      setActive(scope)
      try { localStorage.setItem(scopeKey, scope) } catch {}
      setMessage('Avisos activados en este dispositivo.')
    } catch {
      if (created) await created.unsubscribe().catch(() => {})
      setMessage('No se guardaron los cambios. Revisa los permisos de notificaciones y vuelve a intentarlo.')
    } finally { setBusy(false) }
  }

  async function disable() {
    setBusy(true)
    setMessage('')
    try {
      let removed = false
      try { await syncSubscription('DELETE', subscription, null); removed = true } catch {}
      const stopped = await subscription.unsubscribe()
      if (!stopped && !removed) throw new Error()
      setSubscription(null)
      setActive(null)
      try { localStorage.removeItem(scopeKey) } catch {}
      setMessage(removed ? 'Avisos desactivados.' : 'Avisos detenidos en este dispositivo. No se pudo avisar al servidor.')
    } catch { setMessage('No se pudieron desactivar los avisos. Revisa los permisos de tu navegador.') }
    finally { setBusy(false) }
  }

  const isActive = Boolean(subscription && permission === 'granted')
  const hasPush = Boolean(registration && pushKey && monitoring && permission !== 'denied')
  const subscribedChurch = active && churches.find(item => item.slug === active)
  const liveId = live.map(({ link }) => link.id).join(',')
  useEffect(() => { if (!liveId) setDismissed('') }, [liveId])

  return <>
    <button type="button" className="alerts-button" aria-haspopup="dialog" onClick={() => dialogRef.current.showModal()}>
      <Icon name="bell" /><span>Avisos</span>{isActive && <span className="alerts-dot" aria-label="activados" />}
    </button>
    {liveId && liveId !== dismissed && <aside className="live-alert" aria-live="polite">
      <a href={live[0].link.url} referrerPolicy="no-referrer" onClick={event => watch(event, live[0].link, live[0].name)}>
        <Icon name="broadcast" /> En vivo · {live[0].name} <Icon name="arrow" />
      </a>
      <button type="button" aria-label="Cerrar aviso" onClick={() => setDismissed(liveId)}><Icon name="close" /></button>
    </aside>}
    <dialog ref={dialogRef} className="alerts-dialog" aria-labelledby="alerts-title">
      <header><span className="row-icon"><Icon name="bell" /></span>
        <h2 id="alerts-title">Avisos en vivo</h2>
        <button className="text-action" type="button" onClick={() => dialogRef.current.close()}>Cerrar</button>
      </header>
      {isActive && <p className="success-note">Avisos activos{active === '' ? ' para todas las transmisiones' : subscribedChurch ? ' para ' + subscribedChurch.name : ''}.</p>}
      {!ready ? <p role="status">Comprobando avisos…</p>
        : !monitoring ? <p>Los avisos automáticos aún no están disponibles. Puedes guardar un recordatorio en tu calendario desde Horarios o Mi Zoom.</p>
        : !pushKey ? <p>Verás los servicios confirmados aquí mientras la aplicación esté abierta. Puedes usar tu calendario para recibir un aviso antes del servicio.</p>
        : ios && !installed ? <p>Para recibir avisos en tu iPhone o iPad, abre la aplicación desde la pantalla de inicio.</p>
        : permission === 'denied' ? <p>Tu navegador bloqueó los avisos. Permite las notificaciones para esta página en los ajustes del dispositivo.</p>
        : hasPush ? <>
          <p>Recibe un aviso cuando se confirme una transmisión pública en vivo. Las invitaciones privadas de Zoom quedan fuera. El nombre de la iglesia puede aparecer en la pantalla bloqueada.</p>
          <fieldset disabled={busy}>
            <legend>Quiero recibir avisos de</legend>
            <label><input type="radio" name="scope" checked={scope === ''} onChange={() => setScope('')} />Todas las transmisiones</label>
            {church && <label><input type="radio" name="scope" checked={scope === church.slug} onChange={() => setScope(church.slug)} />Solo {church.name}</label>}
            {subscribedChurch && subscribedChurch.slug !== church?.slug && <label><input type="radio" name="scope" checked={scope === active} onChange={() => setScope(active)} />Solo {subscribedChurch.name}</label>}
          </fieldset>
          {(!isActive || active !== scope) && <button type="button" className="action primary" disabled={busy} onClick={subscribe}>
            {busy ? 'Guardando…' : isActive ? 'Guardar cambios' : 'Activar avisos'}
          </button>}
        </> : <p>Verás un aviso aquí cuando haya una transmisión en vivo. Los avisos con la aplicación cerrada no están disponibles por ahora.</p>}
      {ready && !hasPush && <button type="button" className="text-action" onClick={seeSchedule}><Icon name="calendar" /> Ver horarios del domingo</button>}
      {subscription && <button type="button" className="text-action" disabled={busy} onClick={disable}>Desactivar avisos</button>}
      <p role="status">{message}</p>
      {!installed && <div className="install">
        <h3>Mi Iglesia en tu pantalla de inicio</h3>
        {prompt ? <button className="action secondary" type="button" onClick={async () => {
          await prompt.prompt()
          setPrompt(null)
        }}>Instalar Mi Iglesia</button> : <p>{ios
          ? 'En Safari, toca Compartir y luego “Agregar a inicio”. Abre Mi Iglesia desde el nuevo icono.'
          : 'En el menú de tu navegador, elige “Instalar aplicación” o “Agregar a la pantalla de inicio”, si aparece esa opción.'}</p>}
      </div>}
    </dialog>
  </>
}
