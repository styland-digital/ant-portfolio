import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { Arrow } from './Arrow'

type Props = {
  href: string
  children: ReactNode
  variant?: 'solid' | 'outline'
  external?: boolean
  externalLabel?: string
  className?: string
}

const styles = {
  solid: 'bg-accent text-ink hover:bg-paper',
  outline: 'border border-paper/30 text-paper hover:border-accent hover:text-accent',
} as const

export function ButtonLink({
  href,
  children,
  variant = 'solid',
  external = false,
  externalLabel,
  className,
}: Props) {
  const classes = cn(
    'group inline-flex min-h-11 items-center gap-3 rounded-full px-5 py-3 label transition-colors duration-300',
    styles[variant],
    className,
  )
  const arrow = (
    <Arrow
      direction={external ? 'up-right' : 'right'}
      className="transition-transform duration-300 group-hover:translate-x-0.5"
    />
  )
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {externalLabel ? <span className="sr-only"> {externalLabel}</span> : null}
        {arrow}
      </a>
    )
  }
  return (
    <Link href={href} className={classes}>
      {children}
      {arrow}
    </Link>
  )
}
