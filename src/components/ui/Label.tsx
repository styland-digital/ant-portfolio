import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

type Props = { children: ReactNode; index?: string; className?: string; as?: 'p' | 'span' | 'h2' }

/** Editorial mono label, optionally prefixed with an index: "(01) DESIGN + BUILD". */
export function Label({ children, index, className, as: Tag = 'p' }: Props) {
  return (
    <Tag className={cn('label text-muted', className)}>
      {index ? <span aria-hidden="true">({index}) </span> : null}
      {children}
    </Tag>
  )
}
