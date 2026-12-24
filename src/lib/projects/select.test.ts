import { describe, expect, it } from 'vitest'

import type { ProjectSummary } from './schema'
import {
  availableFilters,
  featuredProjects,
  filterProjects,
  nextProject,
  sortProjects,
} from './select'

const make = (slug: string, over: Partial<ProjectSummary> = {}): ProjectSummary => ({
  slug,
  title: slug,
  client: 'Client',
  year: 2025,
  category: 'development',
  disciplines: ['full-stack'],
  services: ['Build'],
  summary: 'A summary that is long enough.',
  stack: [],
  accent: '#000000',
  featured: false,
  order: 0,
  placeholder: false,
  concept: false,
  ...over,
})

const a = make('a', { order: 2, featured: true })
const b = make('b', { order: 1, category: 'design', disciplines: ['branding'] })
const c = make('c', { order: 0, placeholder: true, featured: true })

describe('sortProjects', () => {
  it('orders by `order` and pushes placeholders last', () => {
    expect(sortProjects([a, b, c]).map((p) => p.slug)).toEqual(['b', 'a', 'c'])
  })
  it('does not mutate its input', () => {
    const input = [a, b, c]
    sortProjects(input)
    expect(input.map((p) => p.slug)).toEqual(['a', 'b', 'c'])
  })
})

describe('filterProjects', () => {
  it('returns everything for "all"', () => {
    expect(filterProjects([a, b, c], 'all')).toHaveLength(3)
  })
  it('filters by category', () => {
    expect(filterProjects([a, b, c], 'design').map((p) => p.slug)).toEqual(['b'])
  })
})

describe('featuredProjects', () => {
  it('keeps featured projects only, real ones first, capped', () => {
    expect(featuredProjects([a, b, c]).map((p) => p.slug)).toEqual(['a', 'c'])
    expect(featuredProjects([a, b, c], 1).map((p) => p.slug)).toEqual(['a'])
  })
})

describe('nextProject', () => {
  it('returns the following project and wraps around', () => {
    expect(nextProject([a, b, c], 'b')?.slug).toBe('a')
    expect(nextProject([a, b, c], 'c')?.slug).toBe('b')
  })
  it('returns undefined for unknown slugs or single-item lists', () => {
    expect(nextProject([a, b], 'zzz')).toBeUndefined()
    expect(nextProject([a], 'a')).toBeUndefined()
  })
})

describe('availableFilters', () => {
  it('only offers categories that hold at least one project', () => {
    expect(availableFilters([a, b])).toEqual(['all', 'design', 'development'])
    expect(availableFilters([a])).toEqual(['all', 'development'])
  })
})
