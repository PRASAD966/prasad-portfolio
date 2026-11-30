import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Github, Linkedin, ScrollProgress } from '../components/ui'
import ConsentBanner from '../components/ConsentBanner'
import { useEffect, useState } from 'react'
import { useTheme } from '../hooks'
import { pageVariants } from '../animations/variants'
import { profile } from '../data/profile'

const nav = [
  ['/', 'Home'], ['/expertise', 'Expertise'], ['/projects', 'Projects'], ['/architecture', 'Architecture'],
  ['/analytics', 'Analytics'], ['/experience', 'Experience'], ['/contact', 'Contact'],
] as const

export default function Layout() {
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => { setOpen(false); window.scrollTo({ top: 0 }) }, [loc.pathname])

  return (
    <>
      <ScrollProgress />
      <ConsentBanner />
      <div className="bg-blobs" aria-hidden><span /><span /></div>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="sticky top-0 z-50 border-b border-line backdrop-blur-xl" style={{ background: 'color-mix(in srgb, var(--bg) 82%, transparent)' }}>
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 font-semibold" aria-label="Prasad Gugulothu, home">
            <span className="mono grid h-8 w-8 place-items-center rounded-lg bg-accent text-sm font-bold text-[color:var(--on-accent)]">PG</span>
            <span className="hidden sm:inline">Prasad Gugulothu</span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `relative rounded-lg px-3 py-2 text-sm transition-colors ${isActive ? 'text-fg' : 'text-muted hover:text-fg'}`}>
                {({ isActive }) => (
                  <>
                    {label}
                    {isActive && <motion.span layoutId="nav-ind" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded bg-accent" />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <a className="btn !p-2" href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={18} /></a>
            <a className="btn !p-2" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={18} /></a>
            <button className="btn !p-2" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }} className="flex">
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <button className="btn !p-2 lg:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle menu">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav id="mobile-nav" aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line lg:hidden">
              <div className="container-x grid py-2">
                {nav.map(([to, label]) => (
                  <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `rounded-lg px-3 py-3 ${isActive ? 'bg-surface-2 text-accent' : 'text-muted'}`}>{label}</NavLink>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <AnimatePresence mode="wait">
        <motion.main key={loc.pathname} id="main" variants={pageVariants} initial="initial" animate="animate" exit="exit">
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <footer className="border-t border-line py-10 text-sm text-muted">
        <div className="container-x flex flex-wrap items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
          <p className="mono text-xs">Diagrams are conceptual · Metrics are résumé-reported</p>
          <div className="flex gap-4">
            <Link className="hover:text-fg" to="/privacy">Privacy</Link>
            <a className="hover:text-fg" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="hover:text-fg" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </footer>
    </>
  )
}
