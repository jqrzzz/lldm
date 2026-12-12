'use client'

import { useEffect, useRef, useState } from 'react'
import { embeddedVideo } from '../lib/playback.mjs'
import { Icon } from './icons'

const radioStream = 'https://stream-174.zeno.fm/2kn039xb8ehvv'

export function Radio({ audioRef }) {
  const [state, setState] = useState('stopped')
  const starting = state === 'starting'
  const playing = state === 'playing'
  const running = playing || starting

  useEffect(() => {
    const audio = audioRef.current
    return () => {
      if (!audio?.hasAttribute('src')) return
      audio.pause()
      audio.removeAttribute('src')
      audio.load()
    }
  }, [audioRef])

  function stop() {
    const audio = audioRef.current
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
    setState('stopped')
  }

  function play() {
    const audio = audioRef.current
    setState('starting')
    audio.src = radioStream
    audio.play().catch(error => {
      if (error.name !== 'AbortError') setState('error')
    })
  }

  useEffect(() => {
    if (!starting) return
    const timeout = setTimeout(() => {
      stop()
      setState('error')
    }, 14000)
    return () => clearTimeout(timeout)
  }, [starting])

  return <div className={`radio${running ? ' playing' : ''}`}>
    <audio ref={audioRef} preload="none" onPlaying={() => setState('playing')}
      onPause={() => setState(previous => previous === 'playing' ? 'stopped' : previous)}
      onEnded={() => setState('stopped')} onError={e => { if (e.target.hasAttribute('src')) setState('error') }} />
    <button type="button" className="radio-play" onClick={running ? stop : play}
      aria-label={running ? 'Detener Radio LLDM' : 'Escuchar Radio LLDM'}>
      <span className="audio-button"><Icon name={running ? 'pause' : 'play'} /></span>
      <span className="row-copy"><strong>Radio LLDM</strong><span aria-live="polite">
        {starting ? 'Conectando…' : playing ? 'Escuchando ahora' : state === 'error' ? 'Reintentar' : 'Escuchar la radio'}
      </span></span>
      <span className="sound-wave" aria-hidden="true">
        {[8,19,12,27,19,35,17,11,24,36,46,32,23,13,28,20,35,26,13,19,10].map((height, i) =>
          <i key={i} style={{ height, animationDelay: (-i * 0.21) + 's' }} />)}
      </span>
    </button>
    {state === 'error' && <a className="radio-fallback" href="https://radiolldm.com/" referrerPolicy="no-referrer">Abrir la emisora <Icon name="external" /></a>}
  </div>
}

export function VideoDialog({ video, close }) {
  const ref = useRef(null)
  const [message, setMessage] = useState('')
  useEffect(() => {
    setMessage('')
    if (video) ref.current?.showModal()
  }, [video])
  if (!video) return null
  const { link, name } = video
  const platform = link.provider === 'facebook' ? 'Facebook' : 'YouTube'
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: name, url: link.url })
      else {
        await navigator.clipboard.writeText(link.url)
        setMessage('Enlace copiado')
      }
    } catch (error) {
      if (error.name !== 'AbortError') setMessage('Puedes copiar el enlace en ' + platform + '.')
    }
  }
  return <dialog ref={ref} className="video-dialog" aria-labelledby="player-title" onClose={close}>
    <header><h2 id="player-title">{name}</h2>
      <button type="button" className="text-action" onClick={() => ref.current.close()}><Icon name="close" /> Cerrar</button>
    </header>
    <iframe src={embeddedVideo(link)} title={`${name} · ${platform}`} allow="autoplay; fullscreen; picture-in-picture"
      allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
    <footer>
      <a className="text-action" href={link.url} rel="noreferrer" target="_blank" onClick={close}>
        Abrir en {platform} <Icon name="external" />
      </a>
      <button type="button" className="text-action" onClick={share}><Icon name="share" /> Compartir</button>
      {message && <p role="status">{message}</p>}
    </footer>
  </dialog>
}
