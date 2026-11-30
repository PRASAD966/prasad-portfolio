import { Canvas } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import { useMemo } from 'react'
import { skills } from '../data/skills'
import { logos } from '../data/logos'
import { useInView, useReducedMotion } from '../hooks'
import { Logo } from '../components/ui'

const items = skills.filter((s) => s.logo && logos[s.logo])
// de-duplicate by logo so the globe shows each mark once
const unique = items.filter((s, i) => items.findIndex((t) => t.logo === s.logo) === i)

function fib(n: number, r: number) {
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2
    const rad = Math.sqrt(1 - y * y)
    const t = Math.PI * (3 - Math.sqrt(5)) * i
    return [Math.cos(t) * rad * r, y * r, Math.sin(t) * rad * r] as [number, number, number]
  })
}

export default function TechGlobe({ selected, onSelect }: { selected: string | null; onSelect: (id: string) => void }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const reduced = useReducedMotion()
  const pts = useMemo(() => fib(unique.length, 2.3), [])
  return (
    <div ref={ref} className="card relative h-[420px] overflow-hidden sm:h-[520px]" aria-label="Interactive 3D technology globe. Drag to rotate. A keyboard-accessible list is provided below.">
      <Canvas camera={{ position: [0, 0, 6.2], fov: 50 }} frameloop={inView ? 'always' : 'never'} dpr={[1, 1.5]}>
        <mesh>
          <sphereGeometry args={[2.25, 28, 20]} />
          <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.12} />
        </mesh>
        {unique.map((s, i) => (
          <Html key={s.id} position={pts[i]} center distanceFactor={7} zIndexRange={[10, 0]}>
            <button
              onClick={() => onSelect(s.id)}
              aria-label={`Select ${s.name}`}
              aria-pressed={selected === s.id}
              className="grid place-items-center rounded-xl border bg-surface p-2 transition-transform hover:scale-125"
              style={{ borderColor: selected === s.id ? 'var(--accent)' : 'var(--border)', boxShadow: selected === s.id ? '0 0 0 2px var(--accent)' : 'none' }}
            >
              <Logo k={s.logo} name={s.name} size={26} />
            </button>
          </Html>
        ))}
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reduced} autoRotateSpeed={0.9} rotateSpeed={0.6} />
      </Canvas>
      <span className="chip absolute bottom-3 left-3">drag to rotate · click a logo</span>
    </div>
  )
}
