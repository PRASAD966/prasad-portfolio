import { showMetrics } from './profile'

// Résumé-reported figures awaiting approval live in src/data/metrics.private.ts (git-ignored, never committed).
// When that file is absent (CI, public deploys) or showMetrics is false, no figure exists in source or in the bundle.
type MetricMap = Record<string, Record<string, string>>
const mods = showMetrics ? import.meta.glob<{ default: MetricMap }>('./metrics.private.ts', { eager: true }) : {}
const map: MetricMap = (Object.values(mods)[0] as { default: MetricMap } | undefined)?.default ?? {}

export const metricValue = (project: string, label: string): string | undefined => map[project]?.[label]
