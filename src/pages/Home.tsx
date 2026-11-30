import { useEffect, useState, lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, ExternalLink as Ext } from 'lucide-react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skills } from '../data/skills'
import { stagger, fadeUp } from '../animations/variants'
import { Counter, Logo, Magnetic, Marquee, Reveal, SectionHead, ExternalLink, Github, Linkedin } from '../components/ui'
import NeuralHero from '../visualizations/NeuralHero'
import { useAnalytics } from '../services/analytics'
import { useDocTitle, useReducedMotion } from '../hooks'

const Terminal = lazy(() => import('../visualizations/Terminal'))

function Rotating() {
  const reduced = useReducedMotion()
  const [i, setI] = useState(0)
  const words = profile.specializations
  useEffect(() => { if (reduced) return; const t = setInterval(() => setI((x) => (x + 1) % words.length), 2200); return () => clearInterval(t) }, [reduced, words.length])
  return (
    <span className="mono inline-flex h-7 items-center text-accent" aria-live="off">
      <span className="mr-2 text-muted">&gt;</span>
      <AnimatePresence mode="wait">
        <motion.span key={words[i]} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.25 }}>{words[i]}</motion.span>
      </AnimatePresence>
      <span className="caret ml-1">▍</span>
    </span>
  )
}

function GitHubStrip() {
  const a = useAnalytics()
  const cell = (label: string, v: number | null | undefined) => (
    <div className="card p-4"><div className="mono text-2xl font-semibold text-accent">{v == null ? 'n/a' : <Counter to={v} />}</div><div className="text-sm text-muted">{label}</div></div>
  )
  if (a.status === 'loading') return <div className="grid gap-3 sm:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="skeleton h-20" />)}</div>
  if (a.status === 'error') return <p className="card p-4 text-muted">GitHub statistics are temporarily unavailable ({a.message}).</p>
  const d = a.data
  return (
    <div className="grid gap-3 sm:grid-cols-4">
      {cell('Public repositories', d.user?.publicRepos)}
      {cell('Followers', d.user?.followers)}
      {cell('Stars received', d.stars)}
      {cell('Contributions, last 12 months', d.contributions?.total)}
    </div>
  )
}

export default function Home() {
  useDocTitle('Prasad Gugulothu | Generative AI & Python Engineer', 'Python Developer | Generative AI & Automation. LLMs, RAG, Agentic AI, computer vision and automation systems. Hyderabad, India.')
  const [flagship, ...rest] = projects
  const words = profile.headline.split(' ')
  return (
    <>
      <section className="container-x grid items-center gap-10 pb-14 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20">
        <motion.div variants={stagger(0.05)} initial="hidden" animate="show" className="grid gap-6">
          <motion.p variants={fadeUp} className="eyebrow">{profile.role} · {profile.org}</motion.p>
          <h1 className="t-display" aria-label={profile.headline}>
            {words.map((w, i) => (
              <motion.span key={i} variants={fadeUp} className={`inline-block ${/Generative|AI|Python/.test(w) ? 'shimmer' : ''}`} aria-hidden>{w}&nbsp;</motion.span>
            ))}
          </h1>
          <motion.p variants={fadeUp} className="t-lead">{profile.intro}</motion.p>
          <motion.div variants={fadeUp}><Rotating /></motion.div>
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
            <Magnetic><Link className="btn btn-primary" to="/projects/aivastra">View flagship project <ArrowRight size={16} /></Link></Magnetic>
            <Magnetic><Link className="btn" to="/architecture">Explore architectures</Link></Magnetic>
            <ExternalLink href={profile.links.github}><Github size={16} /> GitHub</ExternalLink>
            <ExternalLink href={profile.links.linkedin}><Linkedin size={16} /> LinkedIn</ExternalLink>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.7 }}><NeuralHero /></motion.div>
      </section>

      <section className="container-x section" aria-labelledby="featured">
        <SectionHead id="featured" eyebrow="Featured work" title="Real systems, built end to end" lead="Three projects from my work at Nice Digitals. Metrics are résumé-reported, not independently verified telemetry." />
        <Reveal>
          <Link to={`/projects/${flagship.id}`} className="card card-hover relative mb-5 block overflow-hidden p-7 sm:p-9" style={{ background: 'linear-gradient(135deg, var(--surface), var(--surface-2))' }}>
            <span className="chip chip-ok mb-4">Flagship project</span>
            <h3 className="text-3xl sm:text-4xl">{flagship.title}: <span className="text-accent">{flagship.tagline}</span></h3>
            <p className="t-lead mt-3">{flagship.objective}</p>
            <div className="mt-5 flex flex-wrap gap-2">{flagship.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-accent">Read the case study <ArrowRight size={16} /></span>
          </Link>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <Link to={`/projects/${p.id}`} className="card card-hover block h-full p-6">
                <p className="eyebrow" style={{ color: p.accent }}>{p.tagline}</p>
                <h3 className="mt-2 text-2xl">{p.title}</h3>
                <p className="mt-2 text-muted">{p.objective}</p>
                <div className="mt-4 flex flex-wrap gap-2">{p.stack.slice(0, 6).map((s) => <span key={s} className="chip">{s}</span>)}</div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x section" aria-labelledby="stack">
        <SectionHead id="stack" eyebrow="Technology ecosystem" title="Tools I work with" lead="Taken from my résumé. See the Expertise page for the full, filterable list." />
        <Marquee label="Technologies from my résumé">
          {skills.filter((s) => s.logo && s.evidence === 'resume').filter((s, i, a) => a.findIndex((t) => t.logo === s.logo) === i).map((s) => (
            <span key={s.id} className="card flex shrink-0 items-center gap-2 px-3 py-2 text-sm"><Logo k={s.logo} name={s.name} size={18} />{s.name}</span>
          ))}
        </Marquee>
        <Link to="/expertise" className="btn mt-6">All technologies <ArrowRight size={16} /></Link>
      </section>

      <section className="container-x section" aria-labelledby="gh">
        <SectionHead id="gh" eyebrow="GitHub" title="Public activity" lead="Real data from the GitHub API for PRASAD966, refreshed on a schedule. My professional work lives in private company repositories, so this reflects public projects only." />
        <GitHubStrip />
        <Link to="/analytics" className="btn mt-5">Full analytics <ArrowRight size={16} /></Link>
      </section>

      <section className="container-x section" aria-labelledby="term">
        <SectionHead id="term" eyebrow="Engineering terminal" title="A workflow, simulated" lead="A scripted demonstration of how I run and validate AI workflows. It is not connected to any real model, GPU or service." />
        <Suspense fallback={<div className="skeleton h-60" />}><Terminal /></Suspense>
      </section>

      <section className="container-x section">
        <div className="card flex flex-wrap items-center justify-between gap-5 p-8">
          <div><h2 className="t-h2">Let’s talk about AI engineering</h2><p className="mt-2 text-muted">Open to Python, Generative AI, LLM and automation engineering opportunities.</p></div>
          <div className="flex gap-3"><Link className="btn btn-primary" to="/contact">Contact</Link><ExternalLink href={profile.links.aivastra}>aivastra.com <Ext size={14} /></ExternalLink></div>
        </div>
      </section>
    </>
  )
}
