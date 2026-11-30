import { useRef } from 'react'
import { Briefcase, GraduationCap, Award } from 'lucide-react'
import { experience, atsSummary, profile } from '../data/profile'
import { projects } from '../data/projects'
import { skills, categories } from '../data/skills'
import { SectionHead } from '../components/ui'
import { useScrollTimeline } from '../animations/useScrollTimeline'
import { useDocTitle } from '../hooks'

const icon = { work: Briefcase, education: GraduationCap, cert: Award } as const

export default function Experience() {
  useDocTitle('Experience | Prasad Gugulothu', 'Python Developer | Generative AI & Automation at Nice Digitals since Jan 2025. B.Tech EEE, JNTUH. Python Full Stack certification.')
  const ref = useRef<HTMLDivElement>(null)
  useScrollTimeline(ref)
  return (
    <div className="container-x section">
      <SectionHead eyebrow="Experience" title="Career timeline" lead="From résumé: employment, education and certification." />
      <div ref={ref} className="relative grid gap-8 pl-9">
        <div className="absolute bottom-2 left-3 top-2 w-px bg-line" aria-hidden />
        <div data-gsap-line className="absolute bottom-2 left-3 top-2 w-px bg-accent" aria-hidden />
        {experience.map((e) => { const I = icon[e.kind]; return (
          <section key={e.title} data-gsap-item className="card relative p-6">
            <span className="absolute -left-[2.35rem] top-6 grid h-7 w-7 place-items-center rounded-full border border-accent bg-bg text-accent"><I size={14} /></span>
            <p className="mono text-xs text-accent">{e.period}</p><h3 className="mt-1 text-xl">{e.title}</h3><p className="text-muted">{e.org}</p>
            {e.points.length > 0 && <ul className="mt-3 grid list-disc gap-2 pl-5 text-muted">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          </section>) })}
      </div>

      <section className="mt-16" aria-labelledby="ats">
        <SectionHead id="ats" eyebrow="Résumé" title="ATS-friendly résumé (text version)" lead="Plain, searchable text. Phone and email are intentionally omitted from the public site. A sanitized PDF will be added after approval." />
        <article className="card p-7" aria-label="Résumé text">
          <h3 className="text-2xl">{profile.name.toUpperCase()}</h3>
          <p className="text-muted">{profile.role} · {profile.location}</p>
          <p className="text-sm text-muted">LinkedIn: {profile.links.linkedin} · GitHub: {profile.links.github}</p>
          <h4 className="mono mt-6 text-xs text-accent">PROFESSIONAL SUMMARY</h4><p className="text-muted">{atsSummary}</p>
          <h4 className="mono mt-6 text-xs text-accent">TECHNICAL SKILLS</h4>
          <dl className="grid gap-1 text-sm text-muted">{categories.map((c) => <div key={c}><dt className="inline font-semibold text-fg">{c}: </dt><dd className="inline">{skills.filter((s) => s.category === c && s.evidence === 'resume').map((s) => s.name).join(', ')}</dd></div>)}</dl>
          <h4 className="mono mt-6 text-xs text-accent">PROFESSIONAL EXPERIENCE</h4>
          <p className="font-medium">{experience[0].title} | {experience[0].org} | {experience[0].period}</p>
          <ul className="list-disc pl-5 text-sm text-muted">{experience[0].points.map((p) => <li key={p}>{p}</li>)}</ul>
          <h4 className="mono mt-6 text-xs text-accent">SELECTED PROJECTS</h4>
          {projects.map((p) => <div key={p.id} className="mt-2"><p className="font-medium">{p.title}: {p.tagline}</p><ul className="list-disc pl-5 text-sm text-muted">{p.contribution.map((c) => <li key={c}>{c}</li>)}</ul></div>)}
          <h4 className="mono mt-6 text-xs text-accent">EDUCATION</h4><p className="text-sm text-muted">{experience[1].org} | {experience[1].title} | {experience[1].period}</p>
          <h4 className="mono mt-6 text-xs text-accent">CERTIFICATION</h4><p className="text-sm text-muted">{experience[2].title} | {experience[2].org}</p>
        </article>
      </section>
    </div>
  )
}
