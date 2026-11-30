import { lazy, Suspense, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Link } from 'react-router-dom'
import { categories, skills } from '../data/skills'
import { projects } from '../data/projects'
import { Logo, SectionHead } from '../components/ui'
import { useDocTitle, useIsCoarse, useWebGL } from '../hooks'

const TechGlobe = lazy(() => import('../visualizations/TechGlobe'))

export default function Expertise() {
  useDocTitle('Expertise | Prasad Gugulothu', 'Technologies and engineering skills from résumé and project work: Generative AI, LLMs, RAG, computer vision, Python, automation.')
  const webgl = useWebGL(), coarse = useIsCoarse()
  const [cat, setCat] = useState<string>('All')
  const [project, setProject] = useState<string>('all')
  const [sel, setSel] = useState<string | null>('python')
  const list = useMemo(() => skills.filter((s) => (cat === 'All' || s.category === cat) && (project === 'all' || s.projects.includes(project as never))), [cat, project])
  const selected = skills.find((s) => s.id === sel)

  return (
    <div className="container-x section">
      <SectionHead eyebrow="Technical expertise" title="A working toolkit, not a skill-meter" lead="Every item comes from my résumé or is a tool I use day to day. There are no proficiency percentages. Instead, each technology links to the project where I used it." />

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        {webgl && !coarse ? (
          <Suspense fallback={<div className="skeleton h-[520px]" />}><TechGlobe selected={sel} onSelect={setSel} /></Suspense>
        ) : (
          <div className="card p-5">
            <p className="mb-3 text-sm text-muted">{coarse ? 'Lightweight view for mobile:' : 'WebGL is unavailable, so a lightweight view is shown:'} tap a technology.</p>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {skills.filter((s) => s.logo).filter((s, i, a) => a.findIndex((t) => t.logo === s.logo) === i).map((s) => (
                <button key={s.id} onClick={() => setSel(s.id)} aria-label={s.name} aria-pressed={sel === s.id} className="card grid place-items-center p-3" style={sel === s.id ? { borderColor: 'var(--accent)' } : undefined}><Logo k={s.logo} name={s.name} size={26} /></button>
              ))}
            </div>
          </div>
        )}
        <aside className="card p-6" aria-live="polite" aria-label="Selected technology details">
          <AnimatePresence mode="wait">
            {selected && (
              <motion.div key={selected.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <div className="mb-3 flex items-center gap-3"><Logo k={selected.logo} name={selected.name} size={36} /><div><h3 className="text-2xl">{selected.name}</h3><p className="mono text-xs text-muted">{selected.category}</p></div></div>
                <span className={`chip ${selected.evidence === 'resume' ? 'chip-ok' : ''}`}>{selected.evidence === 'resume' ? 'Listed on résumé' : 'Tooling I use'}</span>
                <h4 className="mt-5 text-sm font-semibold">Used in</h4>
                {selected.projects.length ? (
                  <ul className="mt-2 grid gap-2">{selected.projects.map((id) => { const p = projects.find((x) => x.id === id)!; return <li key={id}><Link className="text-accent underline-offset-4 hover:underline" to={`/projects/${id}`}>{p.title}</Link> <span className="text-sm text-muted">· {p.tagline}</span></li> })}</ul>
                ) : <p className="mt-2 text-sm text-muted">Listed on résumé as a general skill; not mapped to one of the three featured projects.</p>}
              </motion.div>
            )}
          </AnimatePresence>
        </aside>
      </div>

      <section className="mt-14" aria-labelledby="filters">
        <h2 id="filters" className="t-h2 mb-5">All technologies</h2>
        <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {['All', ...categories].map((c) => <button key={c} className="btn !py-1.5 text-sm" aria-pressed={cat === c} onClick={() => setCat(c)} style={cat === c ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : undefined}>{c}</button>)}
        </div>
        <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by project">
          <span className="mono text-xs text-muted">Project:</span>
          {[{ id: 'all', title: 'All' }, ...projects].map((p) => <button key={p.id} className="btn !py-1 text-xs" aria-pressed={project === p.id} onClick={() => setProject(p.id)} style={project === p.id ? { borderColor: 'var(--accent-2)', color: 'var(--accent-2)' } : undefined}>{p.title}</button>)}
        </div>
        <motion.ul layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label={`${list.length} technologies`}>
          <AnimatePresence>
            {list.map((s) => (
              <motion.li key={s.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.2 }}>
                <button onClick={() => { setSel(s.id); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="card card-hover flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm">
                  <Logo k={s.logo} name={s.name} size={22} /><span className="grow">{s.name}</span>{s.evidence === 'tooling' && <span className="chip">tool</span>}
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && <p className="text-muted">No technologies match this filter.</p>}
        <p className="mt-6 text-sm text-muted">“Listed on résumé” = stated in my résumé skills section. “Tool” = developer tooling I use that is not a résumé skill. No certifications beyond Python Full Stack Development (Naresh IT) are claimed.</p>
      </section>
    </div>
  )
}
