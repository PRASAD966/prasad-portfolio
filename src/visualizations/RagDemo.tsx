import { useState } from 'react'
import { motion } from 'motion/react'
import { Conceptual } from '../components/ui'

// Fictional, sanitized sample knowledge base. No real documents or customer data.
const chunks = [
  { id: 'c1', text: 'Orders ship within 2 business days. Express shipping arrives in 1 day.', tags: ['shipping', 'delivery', 'orders', 'ship'] },
  { id: 'c2', text: 'Returns are accepted within 30 days if the item is unused.', tags: ['return', 'refund', 'returns', 'days'] },
  { id: 'c3', text: 'Support is available Monday to Friday, 9am to 6pm IST via chat.', tags: ['support', 'hours', 'contact', 'chat', 'open'] },
  { id: 'c4', text: 'Premium plan includes priority support and 10 team seats.', tags: ['plan', 'premium', 'price', 'seats', 'team'] },
]
const questions = ['How long does shipping take?', 'Can I return an item?', 'When is support open?']
const stages = ['User query', 'Embedding', 'Vector search', 'Context retrieval', 'LLM generation', 'Grounded response']
const stageInfo = [
  'The user asks a question in natural language.',
  'The query is turned into a vector (a list of numbers capturing meaning). Here, a toy keyword-overlap score stands in for a real embedding model.',
  'The vector index (FAISS in a real system) finds the chunks most similar to the query.',
  'The top chunks are selected as context to give the model.',
  'The LLM writes an answer using ONLY the retrieved context. Here, a template simulates this step.',
  'The answer cites the chunk it came from, so it is grounded in the documents.',
]

function score(q: string, tags: string[]) {
  const words = q.toLowerCase().replace(/[^a-z ]/g, '').split(' ')
  return tags.reduce((a, t) => a + (words.some((w) => w.startsWith(t.slice(0, 4)) && w.length > 2) ? 1 : 0), 0)
}

export default function RagDemo() {
  const [q, setQ] = useState(questions[0])
  const [stage, setStage] = useState(0)
  const ranked = chunks.map((c) => ({ ...c, s: score(q, c.tags) })).sort((a, b) => b.s - a.s)
  const top = ranked[0].s > 0 ? ranked[0] : null
  const answer = top ? `${top.text} [source: ${top.id}]` : 'I could not find that in the provided documents.'

  return (
    <div className="card p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg">Interactive RAG pipeline (demonstration)</h3>
        <Conceptual>Educational demo · sample data · not a live system</Conceptual>
      </div>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Sample questions">
        {questions.map((x) => <button key={x} className="btn !py-1.5 text-sm" aria-pressed={q === x} style={q === x ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : undefined} onClick={() => { setQ(x); setStage(0) }}>{x}</button>)}
      </div>
      <ol className="mb-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {stages.map((s, i) => (
          <li key={s}>
            <button className="w-full rounded-lg border p-2 text-left text-xs transition-colors" aria-current={stage === i ? 'step' : undefined}
              style={{ borderColor: stage === i ? 'var(--accent)' : 'var(--border)', background: stage >= i ? 'var(--surface-2)' : 'var(--surface)' }} onClick={() => setStage(i)}>
              <span className="mono text-accent">{i + 1}</span> {s}
            </button>
          </li>
        ))}
      </ol>
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm text-muted" aria-live="polite"><strong className="text-fg">{stages[stage]}:</strong> {stageInfo[stage]}</p>
          <div className="flex gap-2">
            <button className="btn !py-1.5 text-sm" disabled={stage === 0} onClick={() => setStage((s) => s - 1)}>Back</button>
            <button className="btn btn-primary !py-1.5 text-sm" disabled={stage === 5} onClick={() => setStage((s) => s + 1)}>Next stage</button>
          </div>
          {stage >= 4 && <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card mt-3 p-3 text-sm"><span className="chip chip-ok mb-1">{stage === 5 ? 'grounded response' : 'draft'}</span><br />{stage === 5 ? answer : 'Generating from retrieved context…'}</motion.p>}
        </div>
        <ul className="grid gap-2" aria-label="Knowledge base chunks">
          {ranked.map((c) => {
            const hit = stage >= 2 && c.s > 0
            return (
              <motion.li key={c.id} layout className="rounded-lg border p-3 text-sm" style={{ borderColor: hit ? 'var(--accent)' : 'var(--border)', opacity: stage >= 2 && !hit ? 0.5 : 1 }}>
                <span className="mono text-xs text-muted">{c.id}{stage >= 2 && <> · similarity {c.s}</>}</span>
                <div>{c.text}</div>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
