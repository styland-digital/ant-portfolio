import type { Metadata } from 'next'

import { type Locale, locales, localeTags } from '@/i18n/config'
import { localePath } from '@/i18n/routes'
import { siteUrl } from '@/lib/site'

type PageMeta = { locale: Locale; path: string; title: string; description: string }

/** Canonical + hreflang alternates + OpenGraph for one localized page. */
export function pageMetadata({ locale, path, title, description }: PageMeta): Metadata {
  const languages = Object.fromEntries(locales.map((l) => [localeTags[l], localePath(l, path)]))
  return {
    title,
    description,
    alternates: {
      canonical: localePath(locale, path),
      languages: { ...languages, 'x-default': localePath('fr', path) },
    },
    openGraph: {
      title,
      description,
      url: localePath(locale, path),
      locale: localeTags[locale].replace('-', '_'),
      type: 'website',
      siteName: 'Styland Digital',
    },
    twitter: { card: 'summary_large_image', title, description },
    metadataBase: siteUrl(),
  }
}
