import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink as Ext, ShieldCheck } from 'lucide-react'
import { getProject, projects } from '../data/projects'
import { Metric, Reveal, SectionHead, Conceptual } from '../components/ui'
import { metricValue } from '../data/metrics'
import { TryOnFlow, ApiFlow, ComfyConcept } from '../visualizations/AivastraGraphics'
import { usePageSeo } from '../hooks'
import NotFound from './NotFound'

const ArchExplorer = lazy(() => import('../architecture/ArchExplorer'))
const RagDemo = lazy(() => import('../visualizations/RagDemo'))

export default function CaseStudyPage() {
  const { id } = useParams()
  const p = getProject(id ?? '')
  usePageSeo(p ? `projects/${p.id}` : '404', { noindex: !p })
  if (!p) return <NotFound />
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  return (
    <article className="container-x section">
      <Link to="/projects" className="mb-6 inline-flex items-center gap-2 text-sm text-muted hover:text-fg"><ArrowLeft size={14} /> All projects</Link>
      <header className="mb-12 grid gap-4">
        <p className="eyebrow" style={{ color: p.accent }}>{p.tagline}</p>
        <h1 className="t-display">{p.title}</h1>
        <p className="t-lead">{p.objective}</p>
        <div className="flex flex-wrap items-center gap-3"><span className="chip chip-ok">{p.status}</span>
          {p.website && <a className="btn" href={p.website} target="_blank" rel="noopener noreferrer">Visit {p.website.replace('https://', '')} <Ext size={14} /></a>}</div>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <Reveal><section className="card h-full p-6"><h2 className="text-xl">Business problem</h2><p className="mt-2 text-muted">{p.problem}</p></section></Reveal>
        <Reveal delay={0.06}><section className="card h-full p-6"><h2 className="text-xl">My contribution</h2><ul className="mt-2 grid list-disc gap-2 pl-5 text-muted">{p.contribution.map((c) => <li key={c}>{c}</li>)}</ul></section></Reveal>
      </div>

      {p.achievements.length > 0 && (
        <section className="mt-12" aria-labelledby="ach"><SectionHead id="ach" eyebrow="Reported outcomes" title="Achievements" lead="Résumé-reported figures (approximate), not independently verified production telemetry." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{p.achievements.map((a) => <Metric key={a.label} {...a} value={metricValue(p.id, a.label)} />)}</div></section>
      )}

      <section className="mt-12" aria-labelledby="tech"><SectionHead id="tech" eyebrow="Technology" title="Stack" />
        <div className="flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip !text-sm !px-3 !py-1">{s}</span>)}</div></section>

      <section className="mt-12" aria-labelledby="dn"><SectionHead id="dn" eyebrow="Engineering" title="Design notes" lead="Why this kind of stack suits the problem. General engineering rationale based on the technologies listed on my résumé, not production telemetry." />
        <ul className="grid list-disc gap-2 pl-5 text-muted md:grid-cols-2 md:gap-x-10">{p.designNotes.map((n) => <li key={n}>{n}</li>)}</ul></section>

      <section className="mt-12" aria-labelledby="ch"><SectionHead id="ch" eyebrow="Engineering" title="Challenges and solutions" lead="Derived from the technologies and responsibilities listed on my résumé." />
        <div className="grid gap-4 md:grid-cols-3">{p.challenges.map((c) => (
          <div key={c.challenge} className="card p-5"><p className="mono text-xs text-warn">CHALLENGE</p><p className="font-medium">{c.challenge}</p><p className="mono mt-3 text-xs text-ok">APPROACH</p><p className="text-sm text-muted">{c.solution}</p></div>))}</div></section>

      <section className="mt-12" aria-labelledby="viz"><SectionHead id="viz" eyebrow="Interactive" title={p.id === 'ai-agents' ? 'RAG pipeline you can step through' : 'Architecture and workflow'} />
        <Suspense fallback={<div className="skeleton h-96" />}>
          {p.id === 'aivastra' && <div className="grid gap-5"><TryOnFlow /><ArchExplorer initial="tryon" /><div className="grid gap-5 lg:grid-cols-2"><ComfyConcept /><ApiFlow /></div></div>}
          {p.id === 'rankplex' && <ArchExplorer initial="seo" />}
          {p.id === 'ai-agents' && <div className="grid gap-5"><RagDemo /><ArchExplorer initial="agent" /></div>}
        </Suspense></section>

      {p.features && (
        <section className="mt-12" aria-labelledby="feat"><SectionHead id="feat" eyebrow="Product" title="Features and status" lead="Only items marked “résumé-reported” are confirmed by my résumé. The rest are product capabilities awaiting verification and approval before being presented as production features." />
          <ul className="grid gap-2 sm:grid-cols-2">{p.features.map((f) => <li key={f.name} className="card flex items-center justify-between gap-3 px-4 py-3 text-sm">{f.name}<span className={`chip ${f.status === 'resume-reported' ? 'chip-ok' : 'chip-warn'}`}>{f.status === 'resume-reported' ? 'résumé-reported' : 'pending verification'}</span></li>)}</ul>
          <div className="mt-4 flex flex-wrap gap-2"><Conceptual>Before/after demos and screenshots: pending approval</Conceptual></div></section>
      )}

      <section className="mt-12 card p-6" aria-labelledby="sec"><h2 id="sec" className="flex items-center gap-2 text-xl"><ShieldCheck size={20} className="text-ok" /> Security and confidentiality</h2>
        <ul className="mt-3 grid list-disc gap-1 pl-5 text-muted">{p.security.map((s) => <li key={s}>{s}</li>)}</ul>
        <p className="mt-4 text-sm text-muted"><strong className="text-fg">Repository: </strong>{p.repoNote}</p></section>

      <Link to={`/projects/${next.id}`} className="card card-hover mt-12 block p-6"><p className="mono text-xs text-muted">NEXT CASE STUDY</p><p className="text-2xl">{next.title}</p></Link>
    </article>
  )
}
