import '../globals.css'

import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'

import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { MotionProvider } from '@/components/motion/MotionProvider'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { isLocale, locales, localeTags } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionary'
import { pageMetadata } from '@/lib/seo/metadata'

import { bricolage, geistMono } from '../fonts'

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export const viewport: Viewport = { themeColor: '#141413', colorScheme: 'dark' }

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const dict = await getDictionary(lang)
  return {
    ...pageMetadata({
      locale: lang,
      path: '/',
      title: dict.meta.title,
      description: dict.meta.description,
    }),
    title: { default: dict.meta.title, template: `%s — ${dict.meta.siteName}` },
    applicationName: dict.meta.siteName,
    robots: { index: true, follow: true },
  }
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = await getDictionary(lang)

  return (
    <html lang={localeTags[lang]} className={`${bricolage.variable} ${geistMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-50 bg-accent px-4 py-3 label text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          {dict.a11y.skipToContent}
        </a>
        <MotionProvider>
          <SmoothScroll />
          <SiteHeader locale={lang} dict={dict} />
          <main id="main" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
          <SiteFooter locale={lang} dict={dict} />
        </MotionProvider>
      </body>
    </html>
  )
}
