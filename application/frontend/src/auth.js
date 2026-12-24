import { useCallback, useEffect, useRef, useState } from 'react'

export async function requestAuth(action, fields, signal) {
  const response = await fetch(`/api/auth/${action}`, {
    method: fields ? 'POST' : 'GET',
    headers: fields ? { 'Content-Type': 'application/json' } : {},
    body: fields && JSON.stringify(fields),
    credentials: 'same-origin',
    cache: 'no-store',
    signal: signal ?? AbortSignal.timeout(15000),
  })
  const result = await response.json()
  if (!response.ok || !Object.hasOwn(result, 'user')) {
    throw new Error(result.error || 'UNAVAILABLE')
  }
  return result.user
}

export function useSession() {
  // Undefined means the first session check hasn't returned yet.
  const [user, setUser] = useState()
  const pending = useRef()

  const setSession = useCallback((account) => {
    // A previous GET must never overwrite a successful login or logout.
    pending.current?.abort()
    setUser(account)
  }, [])

  const refresh = useCallback(async () => {
    pending.current?.abort()
    const controller = new AbortController()
    pending.current = controller
    try {
      const account = await requestAuth('session', undefined, AbortSignal.any([
        controller.signal, AbortSignal.timeout(10000),
      ]))
      if (!controller.signal.aborted) setSession(account)
    } catch {
      // Allow login retries on first load and leave an open draft alone while offline.
      if (!controller.signal.aborted) setUser(current => current ?? null)
    }
  }, [setSession])

  useEffect(() => {
    refresh()
    const onVisible = () => {
      if (document.visibilityState === 'visible') refresh()
    }
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('online', refresh)
    const timer = window.setInterval(onVisible, 5 * 60 * 1000)
    return () => {
      window.clearInterval(timer)
      pending.current?.abort()
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('online', refresh)
    }
  }, [refresh])

  return { user, setSession }
}
