import { useState } from 'react'
import { motion } from 'motion/react'
import { Conceptual } from '../components/ui'
import { useReducedMotion } from '../hooks'

const steps = [
  { id: 'in', t: 'Inputs', d: 'A person photo and a garment image enter the workflow.' },
  { id: 'pre', t: 'CV preprocessing', d: 'OpenCV resizes and masks; OpenPose estimates body keypoints for alignment.' },
  { id: 'gen', t: 'Diffusion workflow', d: 'A ComfyUI graph combines diffusion models, prompts and LoRA adapters to generate the result.' },
  { id: 'gpu', t: 'GPU inference', d: 'Heavy generation runs on RunPod GPU workers.' },
  { id: 'api', t: 'REST API', d: 'A Flask API returns the generated image to the Studio application.' },
]

/** Interactive, sanitized try-on workflow. Steps are illustrative; no real model runs here. */
export function TryOnFlow() {
  const [i, setI] = useState(0)
  const reduced = useReducedMotion()
  return (
    <div className="card p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h3 className="text-lg">Virtual try-on workflow</h3><Conceptual>Sanitized concept</Conceptual></div>
      <div className="flex flex-wrap items-stretch gap-2">
        {steps.map((s, k) => (
          <button key={s.id} onClick={() => setI(k)} className="relative min-w-[120px] flex-1 rounded-xl border p-3 text-left" aria-pressed={i === k}
            style={{ borderColor: k <= i ? 'var(--accent)' : 'var(--border)', background: k === i ? 'var(--surface-2)' : 'var(--surface)' }}>
            <span className="mono text-xs text-accent">0{k + 1}</span>
            <div className="text-sm font-medium">{s.t}</div>
            {k === i && !reduced && <motion.span layoutId="tryon-dot" className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-accent" />}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">{steps[i].d}</p>
    </div>
  )
}

/** Animated API request/response flow (conceptual). */
export function ApiFlow() {
  const reduced = useReducedMotion()
  return (
    <div className="card p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h3 className="text-lg">API request and response flow</h3><Conceptual>Illustrative</Conceptual></div>
      <svg viewBox="0 0 640 150" className="h-auto w-full" role="img" aria-label="Studio app sends a request to a Flask API, which calls a GPU worker; the image is returned to the app">
        {[['Studio app', 40], ['Flask REST API', 250], ['GPU worker', 460]].map(([l, x]) => (
          <g key={l as string}><rect x={x as number} y="45" width="140" height="60" rx="12" fill="var(--surface-2)" stroke="var(--accent)" /><text x={(x as number) + 70} y="80" textAnchor="middle" fontSize="13" fill="var(--text)">{l}</text></g>
        ))}
        <path id="req" d="M180 65 H250 M390 65 H460" stroke="var(--accent)" strokeWidth="2" className={reduced ? '' : 'dash-flow'} fill="none" />
        <path id="res" d="M460 90 H390 M250 90 H180" stroke="var(--success)" strokeWidth="2" className={reduced ? '' : 'dash-flow'} fill="none" />
        {!reduced && <circle r="4" fill="var(--accent)"><animateMotion dur="2.6s" repeatCount="indefinite" path="M180 65 H250 M250 65 H390 M390 65 H460" keyPoints="0;1" keyTimes="0;1" /></circle>}
        <text x="215" y="55" textAnchor="middle" fontSize="10" fill="var(--text-2)">POST /generate</text>
        <text x="425" y="55" textAnchor="middle" fontSize="10" fill="var(--text-2)">job</text>
        <text x="215" y="108" textAnchor="middle" fontSize="10" fill="var(--text-2)">200 + image</text>
        <text x="320" y="135" textAnchor="middle" fontSize="11" fill="var(--text-2)">request → compute → response (conceptual)</text>
      </svg>
    </div>
  )
}

/** Conceptual ComfyUI node graph. */
export function ComfyConcept() {
  const nodes = [['Load Checkpoint', 20, 20], ['Load LoRA', 20, 100], ['CLIP Text Encode', 200, 20], ['KSampler', 200, 100], ['VAE Decode', 380, 60], ['Save Image', 520, 60]] as const
  return (
    <div className="card p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h3 className="text-lg">ComfyUI-style workflow graph</h3><Conceptual>Not an actual production graph</Conceptual></div>
      <svg viewBox="0 0 660 170" className="h-auto w-full" role="img" aria-label="Node graph: Load Checkpoint and Load LoRA feed CLIP Text Encode and KSampler, then VAE Decode, then Save Image">
        <g stroke="var(--accent)" strokeWidth="1.5" fill="none" opacity="0.7">
          <path d="M140 38 C170 38 170 38 200 38" /><path d="M140 118 C170 118 170 118 200 118" /><path d="M80 56 V100" /><path d="M320 38 C350 38 350 78 380 78" /><path d="M320 118 C350 118 350 78 380 78" /><path d="M490 78 H520" />
        </g>
        {nodes.map(([l, x, y]) => (
          <g key={l}><rect x={x} y={y} width="120" height="36" rx="8" fill="var(--surface-2)" stroke="var(--border)" /><text x={x + 60} y={y + 22} textAnchor="middle" fontSize="11" className="mono" fill="var(--text)">{l}</text></g>
        ))}
      </svg>
    </div>
  )
}
