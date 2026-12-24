'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { cn } from '@/lib/cn'

export type NavItem = { href: string; label: string }

type Props = { items: readonly NavItem[]; className?: string; onNavigate?: () => void }

/** Primary navigation with aria-current on the active section. */
export function NavLinks({ items, className, onNavigate }: Props) {
  const pathname = usePathname()
  return (
    <ul className={className}>
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? 'page' : undefined}
              {...(onNavigate ? { onClick: onNavigate } : {})}
              className={cn(
                'inline-flex min-h-11 items-center transition-colors hover:text-accent md:min-h-7',
                active ? 'text-paper' : 'text-muted',
              )}
            >
              {item.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
