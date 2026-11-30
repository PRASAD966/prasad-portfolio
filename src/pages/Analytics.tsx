import { useAnalytics } from '../services/analytics'
import { Counter, Reveal, SectionHead } from '../components/ui'
import Heatmap from '../visualizations/Heatmap'
import LanguageChart from '../visualizations/LanguageChart'
import { fmtDate } from '../utils'
import { usePageSeo } from '../hooks'
import { profile } from '../data/profile'
import { Star } from 'lucide-react'

function Stat({ label, value, scope }: { label: string; value: number | null | undefined; scope: string }) {
  return (
    <div className="card p-5">
      <div className="mono text-3xl font-semibold text-accent">{value == null ? <span title="Could not be retrieved">unavailable</span> : <Counter to={value} />}</div>
      <div className="mt-1 font-medium">{label}</div><div className="text-xs text-muted">{scope}</div>
    </div>
  )
}

export default function Analytics() {
  usePageSeo('analytics')
  const a = useAnalytics()
  return (
    <div className="container-x section" style={{ minHeight: a.status === 'ready' ? undefined : 1700 }}>
      <SectionHead level={1} eyebrow="GitHub analytics" title="Public engineering activity" lead="Real data from the GitHub REST and GraphQL APIs, collected by a scheduled workflow. Most of my professional work is in private company repositories, so it is not counted here." />
      {a.status === 'loading' && <div className="grid gap-4 sm:grid-cols-3" aria-busy="true">{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="skeleton h-28" />)}</div>}
      {a.status === 'error' && <div role="alert" className="card p-6"><strong>Analytics data is unavailable.</strong><p className="text-muted">The data file could not be loaded ({a.message}). Nothing is shown rather than made-up numbers.</p></div>}
      {a.status === 'ready' && (() => {
        const d = a.data
        const recent = [...d.repos].sort((x, y) => +new Date(y.pushedAt) - +new Date(x.pushedAt)).slice(0, 8)
        return (
          <div className="grid gap-8">
            <p className="chip" role="status">Last successful update: {fmtDate(d.generatedAt)} · scheduled, not real-time</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Stat label="Public repositories" value={d.user?.publicRepos} scope="Public repositories owned by the account" />
              <Stat label="Followers" value={d.user?.followers} scope="Current GitHub followers" />
              <Stat label="Stars received" value={d.stars} scope="Sum across public repositories" />
              <Stat label="Pull requests authored" value={d.pullRequests} scope="Public PRs, all repositories (search API)" />
              <Stat label="Contributions (12 mo)" value={d.contributions?.total} scope="Commits, PRs, issues, reviews on GitHub" />
            </div>
            <Reveal><section className="card p-6" aria-labelledby="hm"><h2 id="hm" className="mb-1 text-xl">Contribution heatmap</h2>
              <p className="mb-4 text-sm text-muted">{d.contributions ? `${d.contributions.from} to ${d.contributions.to}. Real GitHub calendar data.` : 'Contribution calendar unavailable.'}</p>
              {d.contributions ? <Heatmap days={d.contributions.days} /> : <p className="text-muted">Unavailable (authenticated request required or failed). No placeholder data is shown.</p>}</section></Reveal>
            <div className="grid gap-6 lg:grid-cols-2">
              <Reveal><section className="card h-full p-6" aria-labelledby="lg"><h2 id="lg" className="mb-3 text-xl">Languages in public repositories</h2>
                {d.languages?.length ? <LanguageChart languages={d.languages} /> : <p className="text-muted">Language data unavailable.</p>}</section></Reveal>
              <Reveal delay={0.06}><section className="card h-full p-6" aria-labelledby="rc"><h2 id="rc" className="mb-3 text-xl">Recently updated repositories</h2>
                <ul className="grid gap-3">{recent.map((r) => (
                  <li key={r.name} className="flex items-start justify-between gap-3 border-b border-line pb-3 last:border-0">
                    <div><a className="font-medium text-accent hover:underline" href={r.url} target="_blank" rel="noopener noreferrer">{r.name}</a><p className="text-sm text-muted">{r.description || 'No description yet'}</p></div>
                    <div className="mono shrink-0 text-right text-xs text-muted">{r.language ?? '·'}<br />{new Date(r.pushedAt).toISOString().slice(0, 10)}<br /><Star size={11} className="inline" /> {r.stars}</div>
                  </li>))}</ul></section></Reveal>
            </div>
            {d.errors.length > 0 && <details className="card p-4 text-sm text-muted"><summary className="cursor-pointer">Data collection notes ({d.errors.length})</summary><ul className="mt-2 list-disc pl-5">{d.errors.map((e) => <li key={e}>{e}</li>)}</ul></details>}
            <p className="text-sm text-muted">Source: <a className="text-accent underline underline-offset-4 hover:no-underline" href={profile.links.github} target="_blank" rel="noopener noreferrer">github.com/{profile.githubUser}</a>. Scope: {d.scope}</p>
          </div>
        )
      })()}
    </div>
  )
}
