import Link from 'next/link'

import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionary'
import { localePath, routes } from '@/i18n/routes'

type Props = { locale: Locale; dict: Dictionary }

export function SiteFooter({ locale, dict }: Props) {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line gutter-x pt-16 pb-8">
      <p
        aria-hidden="true"
        className="text-display font-semibold tracking-[-0.05em] text-paper select-none"
      >
        Styland<span className="text-accent">.</span>
      </p>
      <div className="mt-12 grid grid-cols-1 gap-6 label text-muted md:grid-cols-12">
        <p className="md:col-span-4">{dict.footer.tagline}</p>
        <p className="md:col-span-3">{dict.footer.basedIn}</p>
        <ul className="flex gap-6 md:col-span-3">
          <li>
            <Link className="hover:text-paper" href={localePath(locale, routes.work)}>
              {dict.nav.work}
            </Link>
          </li>
          <li>
            <Link className="hover:text-paper" href={localePath(locale, routes.studio)}>
              {dict.nav.studio}
            </Link>
          </li>
          <li>
            <Link className="hover:text-paper" href={localePath(locale, routes.contact)}>
              {dict.nav.contact}
            </Link>
          </li>
        </ul>
        <p className="md:col-span-2 md:text-right">
          © {year} — {dict.footer.rights}
        </p>
      </div>
    </footer>
  )
}
