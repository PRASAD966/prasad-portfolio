import { useEffect, useMemo, useRef } from 'react'
import { useInView, useReducedMotion } from '../hooks'
import { Conceptual } from '../components/ui'

const layers = [
  { label: 'Input', n: 3, x: 70 },
  { label: 'Embed', n: 5, x: 190 },
  { label: 'Model', n: 6, x: 310 },
  { label: 'Decode', n: 5, x: 430 },
  { label: 'Output', n: 3, x: 550 },
]
const H = 300

/** Conceptual neural-network / inference pipeline. Packets move along connections; animation pauses off-screen or with reduced motion. */
export default function NeuralHero() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const reduced = useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)

  const nodes = useMemo(() => layers.map((l) => Array.from({ length: l.n }, (_, i) => ({ x: l.x, y: 40 + ((i + 0.5) * (H - 80)) / l.n + (H - 80) / (2 * l.n) * 0 }))), [])
  const edges = useMemo(() => {
    const e: { a: { x: number; y: number }; b: { x: number; y: number }; k: string }[] = []
    nodes.forEach((layer, li) => {
      if (li === nodes.length - 1) return
      layer.forEach((a, ai) => nodes[li + 1].forEach((b, bi) => e.push({ a, b, k: `${li}-${ai}-${bi}` })))
    })
    return e
  }, [nodes])
  const packets = useMemo(() => edges.filter((_, i) => i % 5 === 0), [edges])

  useEffect(() => {
    const s = svgRef.current
    if (!s) return
    if (inView && !reduced) s.unpauseAnimations()
    else s.pauseAnimations()
  }, [inView, reduced])

  return (
    <div ref={ref} className="card relative overflow-hidden p-4" role="img" aria-label="Conceptual neural network and inference pipeline diagram with five stages: input, embed, model, decode, output">
      <div className="mb-2 flex items-center justify-between">
        <span className="mono text-xs text-muted">inference_pipeline.concept</span>
        <Conceptual>Conceptual</Conceptual>
      </div>
      <svg ref={svgRef} viewBox={`0 0 620 ${H + 30}`} className="h-auto w-full" aria-hidden>
        {edges.map((e) => (
          <line key={e.k} x1={e.a.x} y1={e.a.y} x2={e.b.x} y2={e.b.y} stroke="var(--border)" strokeWidth="1" />
        ))}
        {!reduced && packets.map((e, i) => (
          <circle key={e.k} r="2.6" fill="var(--accent)">
            <animateMotion dur={`${2.4 + (i % 4) * 0.5}s`} begin={`${(i % 7) * 0.35}s`} repeatCount="indefinite" path={`M${e.a.x},${e.a.y} L${e.b.x},${e.b.y}`} />
          </circle>
        ))}
        {nodes.map((layer, li) => layer.map((p, i) => (
          <circle key={`${li}-${i}`} cx={p.x} cy={p.y} r="8" fill="var(--surface-2)" stroke={li === 2 ? 'var(--accent-2)' : 'var(--accent)'} strokeWidth="1.5" />
        )))}
        {layers.map((l) => (
          <text key={l.label} x={l.x} y={H + 20} textAnchor="middle" className="mono" fontSize="11" fill="var(--text-2)">{l.label}</text>
        ))}
      </svg>
    </div>
  )
}
