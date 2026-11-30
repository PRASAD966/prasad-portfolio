import { describe, it, expect } from 'vitest'
import seo from '../../src/data/seo.json'
import { projects } from '../../src/data/projects'

const entries = Object.entries(seo as Record<string, { title: string; description: string }>)

describe('seo.json', () => {
  it('covers every public route and case study', () => {
    const keys = entries.map(([k]) => k)
    for (const r of ['', 'expertise', 'projects', 'architecture', 'analytics', 'experience', 'contact']) expect(keys).toContain(r)
    for (const p of projects) expect(keys).toContain(`projects/${p.id}`)
  })
  it('has unique titles and sensible lengths', () => {
    const titles = entries.map(([, v]) => v.title)
    expect(new Set(titles).size).toBe(titles.length)
    for (const [, v] of entries) {
      expect(v.title.length).toBeLessThanOrEqual(75)
      expect(v.description.length).toBeGreaterThanOrEqual(70)
      expect(v.description.length).toBeLessThanOrEqual(170)
    }
  })
  it('contains no private contact data or approval-gated figures', () => {
    const blob = JSON.stringify(seo)
    expect(blob).not.toMatch(/@gmail\.com|\+91|20,000|500K|90–96|10–15 min/i)
  })
})
