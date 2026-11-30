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

export function useDocTitle(title: string, desc?: string) {
  useEffect(() => {
    document.title = title
    if (desc) document.querySelector('meta[name="description"]')?.setAttribute('content', desc)
  }, [title, desc])
}
