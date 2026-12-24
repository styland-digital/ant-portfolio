'use client'

import { useState } from 'react'

import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionary'
import { workPath } from '@/i18n/routes'
import { cn } from '@/lib/cn'
import type { ProjectSummary } from '@/lib/projects/schema'
import { filterProjects, type WorkFilter } from '@/lib/projects/select'

import { ProjectCover } from './ProjectCover'
import { ProjectRow } from './ProjectRow'

type Props = {
  locale: Locale
  projects: readonly ProjectSummary[]
  dict: Pick<Dictionary, 'disciplines' | 'work'>
  withFilters?: boolean
}

const FILTERS: readonly WorkFilter[] = ['all', 'design', 'development']

/** Typographic project index with discipline filter and a cursor-side cover preview. */
export function ProjectIndex({ locale, projects, dict, withFilters = true }: Props) {
  const [filter, setFilter] = useState<WorkFilter>('all')
  const [hovered, setHovered] = useState<string | null>(null)
  const visible = filterProjects(projects, filter)
  const preview = projects.find((p) => p.slug === hovered)

  return (
    <div className="relative">
      {withFilters ? (
        <div role="group" aria-label={dict.work.filterLabel} className="mb-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f)
              }}
              className={cn(
                'min-h-11 rounded-full border px-4 label transition-colors',
                filter === f
                  ? 'border-accent bg-accent text-ink'
                  : 'border-line text-muted hover:border-paper hover:text-paper',
              )}
            >
              {dict.work.filters[f]}
            </button>
          ))}
          <p className="ml-auto self-center label text-muted" aria-live="polite">
            {visible.length} {dict.work.count}
          </p>
        </div>
      ) : null}
      {visible.length === 0 ? (
        <p className="border-t border-line py-10 text-muted">{dict.work.empty}</p>
      ) : (
        <ul className="border-b border-line">
          {visible.map((p, i) => (
            <ProjectRow
              key={p.slug}
              project={p}
              index={i}
              href={workPath(locale, p.slug)}
              dict={dict}
              onHover={setHovered}
            />
          ))}
        </ul>
      )}
      {preview ? (
        <ProjectCover
          project={preview}
          sizes="320px"
          className="pointer-events-none fixed right-6 bottom-6 z-20 hidden aspect-[4/3] w-80 [@media(hover:hover)_and_(pointer:fine)]:flex"
        />
      ) : null}
    </div>
  )
}
