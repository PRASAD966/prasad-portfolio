import { motion, useMotionValue, useSpring, animate } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react'
import { logos } from '../data/logos'
import { fadeUp } from '../animations/variants'
import { useInView, useReducedMotion } from '../hooks'
import { showMetrics } from '../data/profile'

export function Logo({ k, name, size = 22 }: { k?: string; name: string; size?: number }) {
  const l = k ? logos[k] : undefined
  if (!l) {
    return (
      <span aria-hidden className="mono grid place-items-center rounded-md border border-line bg-surface-2 text-accent font-semibold" style={{ width: size, height: size, fontSize: size * 0.42 }}>
        {name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2)}
      </span>
    )
  }
  return (
    <svg role="img" aria-label={l.title} width={size} height={size} viewBox="0 0 24 24" style={{ fill: 'currentColor', color: 'var(--text)' }}>
      <path d={l.path} />
    </svg>
  )
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} transition={{ delay }}>
      {children}
    </motion.div>
  )
}

export function SectionHead({ eyebrow, title, lead, id, level = 2 }: { eyebrow: string; title: string; lead?: string; id?: string; level?: 1 | 2 }) {
  const H = (level === 1 ? 'h1' : 'h2') as 'h1' | 'h2'
  return (
    <header className="mb-10 grid gap-3">
      <p className="eyebrow">{eyebrow}</p>
      <H id={id} className="t-h2">{title}</H>
      {lead && <p className="t-lead">{lead}</p>}
    </header>
  )
}

/** Subtle magnetic effect; disabled for reduced motion and coarse pointers. */
export function Magnetic({ children }: { children: ReactNode }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18 }), sy = useSpring(y, { stiffness: 220, damping: 18 })
  const reduced = useReducedMotion()
  const move = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.18)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25)
  }
  const leave = () => { x.set(0); y.set(0) }
  return <motion.div style={{ x: sx, y: sy, display: 'inline-block' }} onMouseMove={move} onMouseLeave={leave}>{children}</motion.div>
}

export function Counter({ to, suffix = '', decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>()
  const reduced = useReducedMotion()
  const [v, setV] = useState(reduced ? to : 0)
  const done = useRef(false)
  useEffect(() => {
    if (!inView || done.current) return
    done.current = true
    if (reduced) { setV(to); return }
    const c = animate(0, to, { duration: 1.2, ease: 'easeOut', onUpdate: setV })
    return () => c.stop()
  }, [inView, to, reduced])
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>
}

/** Résumé-reported metric. Hidden in public builds until approved. */
export function Metric({ value, label, note }: { value?: string; label: string; note: string }) {
  const shown = showMetrics && !!value
  return (
    <div className="card p-4">
      <div className="mono text-2xl font-semibold text-accent">{shown ? value : 'Pending approval'}</div>
      <div className="mt-1 text-sm font-medium">{label}</div>
      <div className="text-xs text-muted">{shown ? note : 'Reported on résumé; awaiting disclosure approval'}</div>
    </div>
  )
}

export function ExternalLink({ href, children, className = 'btn' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
}

export function Conceptual({ children = 'Conceptual diagram, not production topology' }: { children?: ReactNode }) {
  return <span className="chip chip-warn" role="note">◇ {children}</span>
}

// lucide-react no longer ships brand icons; GitHub uses the simple-icons mark, LinkedIn a neutral "in" glyph.
export function Github({ size = 18 }: { size?: number }) {
  return <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d={logos.github.path} /></svg>
}
export function Linkedin({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3" />
    </svg>
  )
}

export { ScrollProgress, Marquee } from './simple-motion'
