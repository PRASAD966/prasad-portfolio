import ArchExplorer from '../architecture/ArchExplorer'
import { SectionHead } from '../components/ui'
import { useDocTitle } from '../hooks'

export default function Architecture() {
  useDocTitle('AI System Architecture | Prasad Gugulothu', 'Interactive conceptual architectures: image generation, virtual try-on, GPU inference, ComfyUI, RAG, agentic AI, SEO automation and REST APIs.')
  return (
    <div className="container-x section">
      <SectionHead eyebrow="Architecture explorer" title="How these systems fit together" lead="Eight interactive views of patterns I work with. They are conceptual and sanitized, and they are not production topology or live telemetry. Moving dots show the direction of requests and data." />
      <ArchExplorer />
    </div>
  )
}
