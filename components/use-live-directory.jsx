'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { liveCheckFailed, mergeLiveSnapshot, nextExpiry } from '../lib/live-snapshot.mjs'

function pollDelay() {
  const local = new Date()
  const minutes = local.getHours() * 60 + local.getMinutes()
  const sundayService = local.getDay() === 0 && (
    (minutes >= 9 * 60 && minutes < 12 * 60) || (minutes >= 16 * 60 + 30 && minutes < 18 * 60 + 30)
  )
  return sundayService ? 30000 : 60000
}

export function useLiveDirectory(initialDirectory, demo) {
  const router = useRouter()
  const request = useRef(null)
  const loadedAt = useRef(0)
  const [result, setResult] = useState(null)
  const [expiredAt, setExpiredAt] = useState(0)
  const [refreshing, setRefreshing] = useState(false)
  const [failed, setFailed] = useState(false)
  const update = result?.base === initialDirectory ? result : null
  const directory = useMemo(() => {
    if (demo || (!update && !expiredAt)) return initialDirectory
    return mergeLiveSnapshot(initialDirectory, update?.snapshot, Math.max(expiredAt, update?.receivedAt ?? 0))
  }, [initialDirectory, update, expiredAt, demo])

  const refresh = useCallback(async () => {
    if (demo || request.current) return
    const controller = new AbortController()
    request.current = controller
    setRefreshing(true)
    const timer = window.setTimeout(() => controller.abort(), 14000)
    try {
      const reply = await fetch('/api/live', {
        signal: controller.signal, referrerPolicy: 'no-referrer',
      })
      if (!reply.ok) throw new Error('Live directory unavailable')
      const snapshot = await reply.json()
      if (!Array.isArray(snapshot.churches) || !Array.isArray(snapshot.broadcasts)) throw new Error('Invalid live directory')
      if (controller !== request.current) return
      const receivedAt = Date.now()
      setResult({ base: initialDirectory, snapshot, receivedAt })
      setFailed(false)
      // Supabase can also change ordinary listings outside the live projection.
      if (initialDirectory.supabase && (initialDirectory.unavailable || receivedAt - loadedAt.current >= 900000 ||
          snapshot.churches.some(live => !initialDirectory.churches.some(church => church.slug === live.slug)))) {
        loadedAt.current = receivedAt
        router.refresh()
      }
    } catch {
      if (controller === request.current) setFailed(true)
    } finally {
      window.clearTimeout(timer)
      if (controller === request.current) {
        request.current = null
        setRefreshing(false)
      }
    }
  }, [demo, initialDirectory, router])

  useEffect(() => {
    loadedAt.current = Date.now()
    setRefreshing(false)
    setFailed(false)
    return () => {
      request.current?.abort()
      request.current = null
    }
  }, [refresh])

  // Independent of polling and connectivity, including when a suspended PWA
  // resumes after the last positive observation has expired.
  useEffect(() => {
    if (demo) return
    const expires = nextExpiry(directory)
    if (!Number.isFinite(expires)) return
    let timer
    function expire() {
      window.clearTimeout(timer)
      const now = Date.now()
      if (now >= expires) setExpiredAt(now)
      else timer = window.setTimeout(expire, Math.min(expires - now, 2147483647))
    }
    expire()
    window.addEventListener('pageshow', expire)
    document.addEventListener('visibilitychange', expire)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pageshow', expire)
      document.removeEventListener('visibilitychange', expire)
    }
  }, [directory, demo])

  const automatic = initialDirectory.configured || initialDirectory.confirmations || directory.configured || directory.confirmations
  useEffect(() => {
    if (!automatic || demo) return
    let timer
    function schedule(immediate = false) {
      window.clearTimeout(timer)
      if (document.visibilityState !== 'visible') return
      if (immediate) refresh()
      timer = window.setTimeout(resume, pollDelay())
    }
    function resume() { schedule(true) }
    function offline() { setFailed(true) }
    schedule()
    window.addEventListener('offline', offline)
    window.addEventListener('online', resume)
    document.addEventListener('visibilitychange', resume)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('offline', offline)
      window.removeEventListener('online', resume)
      document.removeEventListener('visibilitychange', resume)
    }
  }, [automatic, demo, refresh])

  return {
    directory, refresh, refreshing,
    checkedAt: update?.snapshot.checkedAt ?? null,
    error: failed || (update?.snapshot.error ?? liveCheckFailed(initialDirectory)),
  }
}
