import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** GSAP ScrollTrigger: reveals `[data-gsap-item]` children and draws `[data-gsap-line]`. Skipped under reduced motion. */
export function useScrollTimeline(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const el = root.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-gsap-item]').forEach((item) => {
        gsap.from(item, { opacity: 0, x: -24, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 85%', once: true } })
      })
      const line = el.querySelector('[data-gsap-line]')
      if (line) gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: 'none', transformOrigin: 'top', scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 70%', scrub: true } })
    }, el)
    return () => ctx.revert()
  }, [root])
}
