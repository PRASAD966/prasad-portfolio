import { describe, it, expect } from 'vitest'
import { skills, categories } from '../../src/data/skills'
import { projects } from '../../src/data/projects'
import { architectures } from '../../src/data/architectures'
import { logos } from '../../src/data/logos'
import { profile } from '../../src/data/profile'
import { cx, fmtDate } from '../../src/utils'

describe('data integrity', () => {
  it('every skill has a known category and unique id', () => {
    const ids = new Set(skills.map((s) => s.id))
    expect(ids.size).toBe(skills.length)
    skills.forEach((s) => expect(categories).toContain(s.category))
  })
  it('skill logos exist when specified (or fall back gracefully)', () => {
    const withLogo = skills.filter((s) => s.logo && logos[s.logo])
    expect(withLogo.length).toBeGreaterThan(20)
  })
  it('project skill references are valid', () => {
    const ids = projects.map((p) => p.id)
    skills.forEach((s) => s.projects.forEach((p) => expect(ids).toContain(p)))
  })
  it('three projects, Aivastra first (flagship)', () => {
    expect(projects.map((p) => p.id)).toEqual(['aivastra', 'rankplex', 'ai-agents'])
  })
  it('architecture edges reference existing nodes', () => {
    architectures.forEach((a) => {
      const n = new Set(a.nodes.map((x) => x.id))
      a.edges.forEach(([s, t]) => { expect(n.has(s)).toBe(true); expect(n.has(t)).toBe(true) })
    })
    expect(architectures.length).toBe(8)
  })
  it('profile data contains no private contact info', () => {
    const blob = JSON.stringify(profile)
    expect(blob).not.toMatch(/\+91[\s-]?\d{5}[\s-]?\d{5}|\b[6-9]\d{4}[\s-]\d{5}\b|@gmail\.com|\+91/i)
    expect(profile.links.linkedin).toBe('https://www.linkedin.com/in/prasad-gugulothu-757a93325/')
  })
})

describe('utils', () => {
  it('cx joins truthy', () => expect(cx('a', false, 'b', null)).toBe('a b'))
  it('fmtDate handles null', () => expect(fmtDate(null)).toBe('unavailable'))
})
