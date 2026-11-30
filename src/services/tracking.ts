// Consent-based, OFF-by-default web analytics (Google Analytics 4).
// Nothing loads and no cookie is set unless BOTH are true:
//   1. VITE_GA_MEASUREMENT_ID is set at build time (it is not set today), and
//   2. the visitor clicked "Accept" (Do Not Track / Global Privacy Control are treated as "Decline").
// See docs/analytics.md for setup and privacy requirements.
export const GA_ID: string | undefined = import.meta.env.VITE_GA_MEASUREMENT_ID || undefined
export const trackingConfigured = !!GA_ID && /^G-[A-Z0-9]{6,}$/.test(GA_ID)

const KEY = 'analytics-consent'
export type Consent = 'granted' | 'denied' | null

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void } }

export function privacySignalOptOut(): boolean {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean }
  return nav.globalPrivacyControl === true || navigator.doNotTrack === '1'
}

export function getConsent(): Consent {
  if (!trackingConfigured) return 'denied'
  if (privacySignalOptOut()) return 'denied'
  try { const v = localStorage.getItem(KEY); return v === 'granted' || v === 'denied' ? v : null } catch { return null }
}

export function setConsent(v: 'granted' | 'denied') {
  try { localStorage.setItem(KEY, v) } catch { /* storage unavailable: treated as not consented next load */ }
  if (v === 'granted') loadAnalytics()
}

let loaded = false
export function loadAnalytics() {
  if (loaded || !trackingConfigured || getConsent() !== 'granted') return
  loaded = true
  window.dataLayer = window.dataLayer || []
  // gtag.js expects the Arguments object itself in dataLayer (not an array), so rest params cannot be used here
  // eslint-disable-next-line prefer-rest-params
  window.gtag = function gtag() { (window.dataLayer as unknown[]).push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { anonymize_ip: true, send_page_view: false })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
}

export function trackPageView(path: string, title: string) {
  if (!loaded || getConsent() !== 'granted') return
  window.gtag?.('event', 'page_view', { page_path: path, page_title: title })
}
