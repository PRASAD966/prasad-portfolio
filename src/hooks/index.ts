import seoData from '../data/seo.json'
import { useEffect, useRef, useState, useCallback } from 'react'

export function useReducedMotion(): boolean {
  const [r, setR] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const m = matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setR(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return r
}

/** True while element is in the viewport; used to pause expensive loops. */
export function useInView<T extends Element>(margin = '100px') {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [margin])
  return [ref, inView] as const
}

export function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (document.documentElement.dataset.theme as 'dark' | 'light') || 'dark')
  const toggle = useCallback(() => {
    setTheme((t) => {
      const n = t === 'dark' ? 'light' : 'dark'
      document.documentElement.dataset.theme = n
      try { localStorage.setItem('theme', n) } catch { /* ignore */ }
      return n
    })
  }, [])
  return { theme, toggle }
}

export function useWebGL(): boolean {
  const [ok] = useState(() => {
    try {
      const c = document.createElement('canvas')
      return !!(c.getContext('webgl2') || c.getContext('webgl'))
    } catch { return false }
  })
  return ok
}

export function useIsCoarse(): boolean {
  const [c] = useState(() => typeof matchMedia !== 'undefined' && (matchMedia('(pointer: coarse)').matches || matchMedia('(max-width: 720px)').matches))
  return c
}

export const SITE_ORIGIN = 'https://prasad966.github.io'

/** Sets title, description, canonical and Open Graph tags for a route from src/data/seo.json (same source as the prerender). */
export function usePageSeo(route: string, opts?: { noindex?: boolean }) {
  useEffect(() => {
    const seo = (seoData as Record<string, { title: string; description: string }>)[route]
    const base = import.meta.env.BASE_URL
    const url = `${SITE_ORIGIN}${base}${route ? route + '/' : ''}`
    const set = (sel: string, attr: string, val: string, create?: () => HTMLElement) => {
      let el = document.head.querySelector<HTMLElement>(sel)
      if (!el && create) { el = create(); document.head.appendChild(el) }
      el?.setAttribute(attr, val)
    }
    if (seo) {
      document.title = seo.title
      set('meta[name="description"]', 'content', seo.description)
      set('meta[property="og:title"]', 'content', seo.title)
      set('meta[property="og:description"]', 'content', seo.description)
    }
    set('link[rel="canonical"]', 'href', url)
    set('meta[property="og:url"]', 'content', url)
    const robots = opts?.noindex ? 'noindex' : null
    const existing = document.head.querySelector('meta[name="robots"]')
    if (robots) set('meta[name="robots"]', 'content', robots, () => Object.assign(document.createElement('meta'), { name: 'robots' }))
    else existing?.remove()
  }, [route, opts?.noindex])
}

export function useDocTitle(title: string, desc?: string) {
  useEffect(() => {
    document.title = title
    if (desc) document.querySelector('meta[name="description"]')?.setAttribute('content', desc)
  }, [title, desc])
}
