import Image from 'next/image'

import { cn } from '@/lib/cn'
import { readableOn } from '@/lib/color'
import type { ProjectSummary } from '@/lib/projects/schema'

type Props = { project: ProjectSummary; className?: string; sizes?: string; priority?: boolean }

/** Real cover when provided; otherwise a typographic panel in the project accent (ADR 0001). */
export function ProjectCover({ project, className, sizes = '100vw', priority = false }: Props) {
  if (project.cover) {
    return (
      <div className={cn('relative overflow-hidden', className)}>
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    )
  }
  return (
    <div
      aria-hidden="true"
      className={cn('flex flex-col justify-between p-5 md:p-8', className)}
      style={{ backgroundColor: project.accent, color: readableOn(project.accent) }}
    >
      <span className="label">
        {project.client} — {project.year}
      </span>
      <span className="text-h2 font-semibold">{project.title}</span>
    </div>
  )
}
