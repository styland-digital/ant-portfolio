import Link from 'next/link'

import { Reveal } from '@/components/motion/Reveal'
import { Arrow } from '@/components/ui/Arrow'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionary'
import { localePath, routes } from '@/i18n/routes'

type Props = { locale: Locale; dict: Dictionary }

export function CallToAction({ locale, dict }: Props) {
  return (
    <section aria-labelledby="cta-title" className="gutter-x py-24 md:py-36">
      <Reveal>
        <Link href={localePath(locale, routes.contact)} className="group block">
          <h2
            id="cta-title"
            className="text-display font-semibold text-paper transition-colors duration-500 group-hover:text-accent"
          >
            {dict.home.ctaTitle}
          </h2>
          <p className="mt-8 inline-flex items-center gap-3 label text-muted group-hover:text-paper">
            {dict.home.ctaText}
            <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
          </p>
        </Link>
      </Reveal>
    </section>
  )
}
