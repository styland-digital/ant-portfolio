import Link from 'next/link'

import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionary'
import { localePath, routes } from '@/i18n/routes'

import { LanguageSwitch } from './LanguageSwitch'
import { LocalTime } from './LocalTime'
import { MobileMenu } from './MobileMenu'
import { NavLinks } from './NavLinks'

type Props = { locale: Locale; dict: Dictionary }

/** Information-column header (ADR 0001): brand · tagline · local time + language · nav + CTA. */
export function SiteHeader({ locale, dict }: Props) {
  const items = [
    { href: localePath(locale, routes.work), label: dict.nav.work },
    { href: localePath(locale, routes.studio), label: dict.nav.studio },
    { href: localePath(locale, routes.contact), label: dict.nav.contact },
  ]
  return (
    <header className="absolute inset-x-0 top-0 z-30 grid grid-cols-2 items-start gap-6 gutter-x pt-5 label md:grid-cols-12">
      <Link
        href={localePath(locale)}
        className="inline-flex min-h-11 items-center self-start text-paper md:col-span-3"
      >
        Styland Digital
      </Link>
      <p className="hidden text-muted md:col-span-3 md:block md:pt-3">{dict.footer.tagline}</p>
      <div className="hidden items-start gap-6 text-muted md:col-span-2 md:flex md:flex-col md:gap-0">
        <span className="pt-3">
          <LocalTime locale={locale} />
        </span>
        <LanguageSwitch locale={locale} label={dict.a11y.switchLanguage} />
      </div>
      <nav aria-label={dict.a11y.mainNav} className="hidden md:col-span-2 md:block">
        <NavLinks items={items} className="flex flex-col" />
      </nav>
      <div className="flex items-start justify-end gap-4 md:col-span-2">
        <Link
          href={localePath(locale, routes.contact)}
          className="hidden min-h-11 items-center gap-2 text-accent transition-colors hover:text-paper md:inline-flex"
        >
          {dict.nav.cta} <span aria-hidden="true">→</span>
        </Link>
        <div className="flex items-center gap-4 md:hidden">
          <LanguageSwitch locale={locale} label={dict.a11y.switchLanguage} />
          <MobileMenu
            items={items}
            openLabel="Menu"
            closeLabel={dict.a11y.closeMenu}
            navLabel={dict.a11y.mainNav}
          />
        </div>
      </div>
    </header>
  )
}
