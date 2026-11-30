import { useEffect, useState } from 'react'
import type { AnalyticsData } from '../types'
import { asset } from '../utils'

// Data is produced by a scheduled GitHub Action (PRASAD966/PRASAD966 repo) and copied in at build time.
// No tokens are ever used in the browser.
export type AnalyticsState = { status: 'loading' } | { status: 'error'; message: string } | { status: 'ready'; data: AnalyticsData }

export function useAnalytics(): AnalyticsState {
  const [s, setS] = useState<AnalyticsState>({ status: 'loading' })
  useEffect(() => {
    const ctl = new AbortController()
    fetch(asset('analytics/github.json'), { signal: ctl.signal, cache: 'no-cache' })
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json() as Promise<AnalyticsData> })
      .then((data) => setS({ status: 'ready', data }))
      .catch((e: Error) => { if (e.name !== 'AbortError') setS({ status: 'error', message: e.message }) })
    return () => ctl.abort()
  }, [])
  return s
}
