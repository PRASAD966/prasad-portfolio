import type { Variants } from 'motion/react'

// Reusable Motion variants (Motion owns component enter/hover/route animation; GSAP owns scroll-linked timelines).
export const ease = [0.22, 1, 0.36, 1] as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}
export const stagger = (s = 0.08): Variants => ({ hidden: {}, show: { transition: { staggerChildren: s } } })
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
}
