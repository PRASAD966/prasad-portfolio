import { useEffect, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { useInView, useReducedMotion } from '../hooks'

// Illustrative script only. Nothing here runs a model, GPU or external service, and visitors cannot execute commands.
const script: [string, string][] = [
  ['$', 'python init_workflow.py --demo'],
  ['·', '[demo] loading model configuration (sample values)'],
  ['·', '[demo] building workflow graph: prompt → sampler → decode'],
  ['$', 'python run_sample.py --input sample.json'],
  ['·', '[demo] preprocessing sample image (resize, mask)'],
  ['·', '[demo] simulated inference step 20/20'],
  ['$', 'pytest -q'],
  ['ok', '[demo] 12 passed (illustrative output)'],
  ['·', '[demo] validating API response schema... ok'],
]

export default function Terminal() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const reduced = useReducedMotion()
  const [count, setCount] = useState(0)
  const [paused, setPaused] = useState(false)
  const running = inView && !paused && !reduced && count < script.length

  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => setCount((c) => c + 1), count === 0 ? 400 : 750)
    return () => clearTimeout(t)
  }, [running, count])

  const shown = reduced ? script.length : count

  return (
    <div ref={ref} className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2">
        <span className="mono text-xs text-muted">simulated terminal · demonstration only</span>
        <span className="flex gap-1">
          <button className="btn !p-1.5" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Resume terminal demo' : 'Pause terminal demo'}>{paused ? <Play size={14} /> : <Pause size={14} />}</button>
          <button className="btn !p-1.5" onClick={() => { setCount(0); setPaused(false) }} aria-label="Restart terminal demo"><RotateCcw size={14} /></button>
        </span>
      </div>
      <pre className="mono m-0 min-h-[236px] overflow-x-auto p-4 text-[0.8rem] leading-6" aria-label="Simulated terminal output">
        {script.slice(0, shown).map(([k, line], i) => (
          <div key={i} style={{ color: k === '$' ? 'var(--accent)' : k === 'ok' ? 'var(--success)' : 'var(--text-2)' }}>
            {k === '$' ? '$ ' : '  '}{line}
          </div>
        ))}
        {shown < script.length && <span className="caret text-accent">▍</span>}
      </pre>
    </div>
  )
}
