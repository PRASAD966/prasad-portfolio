import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink as Ext } from 'lucide-react'
import { projects } from '../data/projects'
import { Reveal, SectionHead } from '../components/ui'
import { useDocTitle } from '../hooks'

export default function Projects() {
  useDocTitle('Projects | Prasad Gugulothu', 'Case studies: Aivastra AI virtual try-on, RankPlex SEO automation SaaS, and AI chatbots with RAG and agent workflows.')
  return (
    <div className="container-x section">
      <SectionHead eyebrow="Projects" title="Real-world case studies" lead="Company source code is private, so these case studies describe my contribution, stack and approach. Diagrams are conceptual, and screenshots are added only once approved." />
      <div className="grid gap-6">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={0.05}>
            <article className={`card card-hover grid gap-6 p-7 ${i === 0 ? 'lg:grid-cols-[1.3fr_1fr] sm:p-9' : 'lg:grid-cols-[1.3fr_1fr]'}`} style={i === 0 ? { background: 'linear-gradient(135deg, var(--surface), var(--surface-2))' } : undefined}>
              <div>
                {i === 0 && <span className="chip chip-ok mb-3">Flagship</span>}
                <p className="eyebrow" style={{ color: p.accent }}>{p.tagline}</p>
                <h2 className={i === 0 ? 'text-4xl' : 'text-3xl'}><Link to={`/projects/${p.id}`} className="hover:text-accent">{p.title}</Link></h2>
                <p className="mt-3 text-muted"><strong className="text-fg">Problem: </strong>{p.problem}</p>
                <p className="mt-2 text-muted"><strong className="text-fg">Objective: </strong>{p.objective}</p>
                <div className="mt-4 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link className="btn btn-primary" to={`/projects/${p.id}`}>Case study <ArrowRight size={16} /></Link>
                  {p.website && <a className="btn" href={p.website} target="_blank" rel="noopener noreferrer">{p.website.replace('https://', '')} <Ext size={14} /></a>}
                </div>
              </div>
              <div className="rounded-xl border border-line bg-surface-2 p-5">
                <p className="mono text-xs text-muted">STATUS</p><p className="mb-4">{p.status}</p>
                <p className="mono text-xs text-muted">REPOSITORY</p><p className="text-sm text-muted">{p.repoNote}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
