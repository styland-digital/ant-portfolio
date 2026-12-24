'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { type Locale, localeTags } from '@/i18n/config'
import { switchLocalePath } from '@/i18n/routes'

type Props = { locale: Locale; label: string }

/**
 * Current locale as text + a link to the same page in the other locale.
 * The link's accessible name contains its visible text (WCAG 2.5.3).
 */
export function LanguageSwitch({ locale, label }: Props) {
  const pathname = usePathname()
  const target: Locale = locale === 'fr' ? 'en' : 'fr'
  return (
    <p className="inline-flex min-h-11 items-center gap-1 label text-muted">
      <span className="text-paper">{locale.toUpperCase()}</span>
      <span aria-hidden="true">/</span>
      <Link
        href={switchLocalePath(pathname, target)}
        hrefLang={localeTags[target]}
        className="inline-flex min-h-11 items-center transition-colors hover:text-accent"
      >
        <span className="sr-only">{label} — </span>
        <span lang={localeTags[target]}>{target.toUpperCase()}</span>
      </Link>
    </p>
  )
}
