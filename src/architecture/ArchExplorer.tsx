import { useCallback, useEffect, useMemo, useState } from 'react'
import { Background, BaseEdge, Controls, Handle, MarkerType, Position, ReactFlow, ReactFlowProvider, getSmoothStepPath, useReactFlow, type Edge, type EdgeProps, type Node, type NodeProps } from '@xyflow/react'
import { architectures } from '../data/architectures'
import type { ArchNode } from '../types'
import { useReducedMotion } from '../hooks'
import { Conceptual } from '../components/ui'
import { Maximize2, RotateCcw } from 'lucide-react'

const kindColor: Record<ArchNode['kind'], string> = {
  input: 'var(--success)', process: 'var(--accent)', model: 'var(--accent-2)', store: 'var(--warning)', output: 'var(--success)', infra: 'var(--text-2)',
}
const kindLabel: Record<ArchNode['kind'], string> = { input: 'Input', process: 'Process', model: 'Model', store: 'Store', output: 'Output', infra: 'Infrastructure' }

function ANode({ data, selected }: NodeProps) {
  const d = data as { label: string; kind: ArchNode['kind'] }
  return (
    <div className="rounded-xl border bg-surface px-3 py-2 text-left" style={{ borderColor: selected ? kindColor[d.kind] : 'var(--border)', boxShadow: selected ? `0 0 0 2px ${kindColor[d.kind]}` : undefined, minWidth: 130 }}>
      <Handle type="target" position={Position.Left} style={{ opacity: 0 }} />
      <div className="mono text-[10px] uppercase tracking-wider" style={{ color: kindColor[d.kind] }}>{kindLabel[d.kind]}</div>
      <div className="text-sm font-medium">{d.label}</div>
      <Handle type="source" position={Position.Right} style={{ opacity: 0 }} />
    </div>
  )
}

function PacketEdge(p: EdgeProps) {
  const [path] = getSmoothStepPath(p)
  const animate = (p.data as { animate?: boolean } | undefined)?.animate
  return (
    <>
      <BaseEdge id={p.id} path={path} markerEnd={p.markerEnd} style={{ stroke: 'var(--accent)', strokeWidth: 1.5, opacity: 0.55 }} />
      {animate && (
        <circle r="4" fill="var(--accent)">
          <animateMotion dur="2.4s" repeatCount="indefinite" path={path} />
        </circle>
      )}
    </>
  )
}

const nodeTypes = { arch: ANode }
const edgeTypes = { packet: PacketEdge }

function Flow({ id, onPick, picked }: { id: string; onPick: (n: ArchNode) => void; picked: string | null }) {
  const g = architectures.find((a) => a.id === id)!
  const reduced = useReducedMotion()
  const rf = useReactFlow()
  const nodes: Node[] = useMemo(() => g.nodes.map((n) => ({ id: n.id, type: 'arch', position: { x: n.x, y: n.y }, data: { label: n.label, kind: n.kind }, selected: n.id === picked })), [g, picked])
  const edges: Edge[] = useMemo(() => g.edges.map(([s, t]) => ({ id: `${s}-${t}`, source: s, target: t, type: 'packet', data: { animate: !reduced }, markerEnd: { type: MarkerType.ArrowClosed, color: 'var(--accent)' } })), [g, reduced])
  useEffect(() => { const t = setTimeout(() => rf.fitView({ padding: 0.15, duration: reduced ? 0 : 400 }), 30); return () => clearTimeout(t) }, [id, rf, reduced])
  return (
    <div className="relative h-[420px] w-full">
      <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} edgeTypes={edgeTypes} fitView minZoom={0.3} maxZoom={2} nodesDraggable={false} nodesConnectable={false} proOptions={{ hideAttribution: true }}
        onNodeClick={(_, n) => onPick(g.nodes.find((x) => x.id === n.id)!)} aria-label={`${g.title} architecture diagram`}>
        <Background gap={24} color="var(--border)" />
        <Controls showInteractive={false} />
      </ReactFlow>
      <div className="absolute right-3 top-3 flex gap-2">
        <button className="btn !px-2.5 !py-1.5 text-xs" onClick={() => rf.fitView({ padding: 0.15, duration: 300 })}><Maximize2 size={14} /> Fit</button>
        <button className="btn !px-2.5 !py-1.5 text-xs" onClick={() => { rf.setViewport({ x: 0, y: 0, zoom: 1 }, { duration: 300 }); setTimeout(() => rf.fitView({ padding: 0.15 }), 320) }}><RotateCcw size={14} /> Reset</button>
      </div>
    </div>
  )
}

export default function ArchExplorer({ initial = 'tryon' }: { initial?: string }) {
  const [id, setId] = useState(initial)
  const [node, setNode] = useState<ArchNode | null>(null)
  const g = architectures.find((a) => a.id === id)!
  const pick = useCallback((n: ArchNode) => setNode(n), [])
  useEffect(() => setNode(null), [id])

  return (
    <div className="grid gap-4">
      <div role="tablist" aria-label="Architecture views" className="flex flex-wrap gap-2">
        {architectures.map((a) => (
          <button key={a.id} role="tab" aria-selected={a.id === id} onClick={() => setId(a.id)} className="btn !py-1.5 text-sm" style={a.id === id ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : undefined}>{a.title}</button>
        ))}
      </div>
      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
          <div><h2 className="text-lg">{g.title}</h2><p className="text-sm text-muted">{g.summary}</p></div>
          <Conceptual />
        </div>
        <ReactFlowProvider><Flow id={id} onPick={pick} picked={node?.id ?? null} /></ReactFlowProvider>
        <div className="border-t border-line p-4" aria-live="polite">
          {node ? (
            <p><span className="mono text-xs uppercase" style={{ color: kindColor[node.kind] }}>{kindLabel[node.kind]}</span> <strong>{node.label}</strong>: <span className="text-muted">{node.detail}</span></p>
          ) : <p className="text-sm text-muted">Select a node for details. Scroll to zoom, drag to pan. Moving dots show request/data direction (illustrative).</p>}
        </div>
      </div>
      <details className="card p-4">
        <summary className="cursor-pointer font-medium">Accessible text version of “{g.title}”</summary>
        <ol className="mt-3 grid gap-2 pl-5 text-sm text-muted" style={{ listStyle: 'decimal' }}>
          {g.nodes.map((n) => (
            <li key={n.id}><strong className="text-fg">{n.label}</strong> ({kindLabel[n.kind]}): {n.detail}
              {g.edges.filter(([s]) => s === n.id).length > 0 && <> → feeds: {g.edges.filter(([s]) => s === n.id).map(([, t]) => g.nodes.find((x) => x.id === t)?.label).join(', ')}</>}
            </li>
          ))}
        </ol>
      </details>
    </div>
  )
}
