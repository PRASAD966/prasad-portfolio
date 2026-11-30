import { motion, useScroll, useSpring } from 'motion/react'
import type { ReactNode } from 'react'

/** Thin reading-progress bar at the top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })
  return <motion.div aria-hidden className="scroll-progress" style={{ scaleX }} />
}

/** Endless horizontal strip. Pauses on hover/focus; static and scrollable under reduced motion. */
export function Marquee({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="marquee" role="group" aria-label={label} tabIndex={0}>
      <div className="marquee-track">
        <div className="marquee-set">{children}</div>
        <div className="marquee-set" aria-hidden>{children}</div>
      </div>
    </div>
  )
}
