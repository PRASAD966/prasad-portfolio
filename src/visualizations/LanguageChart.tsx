import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const palette = ['#38BDF8', '#818CF8', '#3FB950', '#F59E0B', '#F472B6', '#2DD4BF', '#A78BFA']

/** Share of repository code bytes by language (public, non-fork repos). Not a proficiency measure. */
export default function LanguageChart({ languages }: { languages: { name: string; bytes: number }[] }) {
  const total = languages.reduce((a, l) => a + l.bytes, 0) || 1
  const data = languages.slice(0, 7).map((l) => ({ name: l.name, pct: +((l.bytes / total) * 100).toFixed(1) }))
  return (
    <div>
      <div style={{ width: '100%', height: 260 }} role="img" aria-label={'Language share by code volume: ' + data.map((d) => `${d.name} ${d.pct}%`).join(', ')}>
        <ResponsiveContainer>
          <BarChart data={data} layout="vertical" margin={{ left: 8, right: 24 }}>
            <XAxis type="number" hide domain={[0, 100]} />
            <YAxis type="category" dataKey="name" width={86} tick={{ fill: 'var(--text-2)', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip cursor={{ fill: 'var(--surface-2)' }} contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--text)' }} formatter={(v) => [`${v}%`, 'Share of code bytes']} />
            <Bar dataKey="pct" radius={4} animationDuration={900} label={{ position: 'right', fill: 'var(--text-2)', fontSize: 11, formatter: (v: unknown) => `${v}%` }}>
              {data.map((_, i) => <Cell key={i} fill={palette[i % palette.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-muted">Scope: code volume across public, non-fork repositories. This is not a measure of personal proficiency.</p>
    </div>
  )
}
