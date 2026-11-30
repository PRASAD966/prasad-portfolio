import { motion } from 'motion/react'
import { useReducedMotion } from '../hooks'

const CELL = 12, GAP = 3

/** GitHub-style contribution heatmap from real day counts. */
export default function Heatmap({ days }: { days: { date: string; count: number }[] }) {
  const reduced = useReducedMotion()
  if (!days.length) return <p className="text-muted">No contribution days available.</p>
  const max = Math.max(1, ...days.map((d) => d.count))
  const first = new Date(days[0].date + 'T00:00:00Z').getUTCDay()
  const weeks = Math.ceil((days.length + first) / 7)
  const level = (c: number) => (c === 0 ? 0 : Math.min(4, Math.ceil((c / max) * 4)))
  const fills = ['var(--surface-2)', 'color-mix(in srgb, var(--accent) 30%, var(--surface-2))', 'color-mix(in srgb, var(--accent) 55%, var(--surface-2))', 'color-mix(in srgb, var(--accent) 80%, var(--surface-2))', 'var(--accent)']
  const w = weeks * (CELL + GAP), h = 7 * (CELL + GAP)
  return (
    <div className="overflow-x-auto">
      <svg width={w} height={h + 4} viewBox={`0 0 ${w} ${h + 4}`} role="img" aria-label={`Contribution heatmap: ${days.reduce((a, d) => a + d.count, 0)} contributions in the last year`}>
        {days.map((d, i) => {
          const idx = i + first
          const col = Math.floor(idx / 7), row = idx % 7
          return (
            <motion.rect key={d.date} x={col * (CELL + GAP)} y={row * (CELL + GAP)} width={CELL} height={CELL} rx="3" fill={fills[level(d.count)]}
              initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reduced ? 0 : col * 0.01 }}>
              <title>{`${d.count} contribution${d.count === 1 ? '' : 's'} on ${d.date}`}</title>
            </motion.rect>
          )
        })}
      </svg>
      <div className="mono mt-2 flex items-center gap-1 text-xs text-muted">Less {fills.map((f, i) => <span key={i} className="inline-block h-3 w-3 rounded-sm" style={{ background: f }} />)} More</div>
    </div>
  )
}
