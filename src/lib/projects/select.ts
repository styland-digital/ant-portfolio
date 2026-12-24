import type { ProjectSummary } from './schema'
import { categories, type Category } from './taxonomy'

export type WorkFilter = Category | 'all'

/** Featured first by `order`, then the rest by `order`. Placeholders always go last. */
export function sortProjects(projects: readonly ProjectSummary[]): ProjectSummary[] {
  return [...projects].sort((a, b) => {
    if (a.placeholder !== b.placeholder) return a.placeholder ? 1 : -1
    return a.order - b.order
  })
}

export function filterProjects(
  projects: readonly ProjectSummary[],
  filter: WorkFilter,
): ProjectSummary[] {
  return filter === 'all' ? [...projects] : projects.filter((p) => p.category === filter)
}

/** "all" plus only the categories that hold at least one project: never an empty filter. */
export function availableFilters(projects: readonly ProjectSummary[]): WorkFilter[] {
  return ['all', ...categories.filter((c) => projects.some((p) => p.category === c))]
}

export function featuredProjects(projects: readonly ProjectSummary[], max = 4): ProjectSummary[] {
  return sortProjects(projects.filter((p) => p.featured)).slice(0, max)
}

/** The project after `slug` in display order, wrapping around. */
export function nextProject(
  projects: readonly ProjectSummary[],
  slug: string,
): ProjectSummary | undefined {
  const ordered = sortProjects(projects)
  const index = ordered.findIndex((p) => p.slug === slug)
  if (index === -1 || ordered.length < 2) return undefined
  return ordered[(index + 1) % ordered.length]
}
