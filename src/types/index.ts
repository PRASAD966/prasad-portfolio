export type ProjectId = 'aivastra' | 'rankplex' | 'ai-agents'

export type Evidence = 'resume' | 'tooling'

export interface Skill {
  id: string
  name: string
  category: string
  logo?: string
  evidence: Evidence
  projects: ProjectId[]
  note?: string
}

export type FeatureStatus = 'resume-reported' | 'pending-verification'

export interface CaseStudy {
  id: ProjectId
  title: string
  tagline: string
  status: string
  website?: string
  repoNote: string
  problem: string
  objective: string
  contribution: string[]
  stack: string[]
  challenges: { challenge: string; solution: string }[]
  /** Values are NOT stored here: they live in the git-ignored src/data/metrics.private.ts until approved. */
  achievements: { label: string; note: string }[]
  features?: { name: string; status: FeatureStatus }[]
  /** General engineering rationale for the résumé-listed stack (not production telemetry). */
  designNotes: string[]
  security: string[]
  archId: string
  accent: string
}

export interface ArchNode {
  id: string
  label: string
  kind: 'input' | 'process' | 'model' | 'store' | 'output' | 'infra'
  detail: string
  x: number
  y: number
}

export interface ArchGraph {
  id: string
  title: string
  summary: string
  nodes: ArchNode[]
  edges: [string, string][]
}

export interface RepoSummary {
  name: string
  description: string | null
  language: string | null
  stars: number
  url: string
  pushedAt: string
  fork: boolean
}

export interface AnalyticsData {
  generatedAt: string | null
  scope: string
  user: { login: string; publicRepos: number | null; followers: number | null; following: number | null; url: string } | null
  stars: number | null
  repos: RepoSummary[]
  languages: { name: string; bytes: number }[] | null
  contributions: { total: number | null; from: string; to: string; days: { date: string; count: number }[] } | null
  pullRequests: number | null
  errors: string[]
}
