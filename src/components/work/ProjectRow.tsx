import Link from 'next/link'

import type { Dictionary } from '@/i18n/dictionary'
import type { ProjectSummary } from '@/lib/projects/schema'

type Props = {
  project: ProjectSummary
  href: string
  index: number
  dict: Pick<Dictionary, 'disciplines' | 'work'>
  onHover?: (slug: string | null) => void
}

/** One line of the typographic index: number · giant title · disciplines · year. */
export function ProjectRow({ project, href, index, dict, onHover }: Props) {
  const disciplines = project.disciplines.map((d) => dict.disciplines[d]).join(', ')
  return (
    <li className="border-t border-line">
      <Link
        href={href}
        onMouseEnter={() => onHover?.(project.slug)}
        onMouseLeave={() => onHover?.(null)}
        onFocus={() => onHover?.(project.slug)}
        onBlur={() => onHover?.(null)}
        className="group grid grid-cols-12 items-baseline gap-4 py-6 md:py-8"
      >
        <span className="col-span-2 label text-muted md:col-span-1">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="col-span-10 text-h2 font-semibold transition-colors duration-300 group-hover:text-accent md:col-span-6">
          {project.title}
          {project.placeholder ? (
            <span className="ml-3 align-middle label text-muted">[{dict.work.placeholder}]</span>
          ) : null}
        </span>
        <span className="col-span-10 col-start-3 label text-muted md:col-span-4 md:col-start-auto">
          {disciplines}
        </span>
        <span className="col-span-2 text-right label text-muted max-md:hidden md:col-span-1">
          {project.year}
        </span>
      </Link>
    </li>
  )
}
