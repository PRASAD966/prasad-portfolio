import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getConsent, loadAnalytics, setConsent, trackPageView, trackingConfigured } from '../services/tracking'

/** Renders nothing (and loads nothing) unless analytics is configured. Page views are sent only after consent. */
export default function ConsentBanner() {
  const [consent, setLocal] = useState(getConsent)
  const loc = useLocation()
  useEffect(() => { if (consent === 'granted') loadAnalytics() }, [consent])
  useEffect(() => { if (consent === 'granted') trackPageView(loc.pathname, document.title) }, [loc.pathname, consent])
  if (!trackingConfigured || consent !== null) return null
  const choose = (v: 'granted' | 'denied') => { setConsent(v); setLocal(v) }
  return (
    <div role="region" aria-label="Analytics consent" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl border border-line bg-surface p-4 text-sm shadow-lg" style={{ borderRadius: 8 }}>
      <p className="mb-3 text-muted">This site would like to use Google Analytics to count visits (anonymised IP, no advertising). It is optional. See the <Link className="text-accent underline" to="/privacy">privacy note</Link>.</p>
      <div className="flex gap-2">
        <button className="btn btn-primary !py-1.5" onClick={() => choose('granted')}>Accept</button>
        <button className="btn !py-1.5" onClick={() => choose('denied')}>Decline</button>
      </div>
    </div>
  )
}
