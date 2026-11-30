import ArchExplorer from '../architecture/ArchExplorer'
import { SectionHead } from '../components/ui'
import { usePageSeo } from '../hooks'

export default function Architecture() {
  usePageSeo('architecture')
  return (
    <div className="container-x section">
      <SectionHead level={1} eyebrow="Architecture explorer" title="How these systems fit together" lead="Eight interactive views of patterns I work with. They are conceptual and sanitized, and they are not production topology or live telemetry. Moving dots show the direction of requests and data." />
      <ArchExplorer />
    </div>
  )
}
