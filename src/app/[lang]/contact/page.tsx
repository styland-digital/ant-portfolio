import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { BookingCard } from '@/components/contact/BookingCard'
import { ContactForm } from '@/components/contact/ContactForm'
import { LineReveal } from '@/components/motion/LineReveal'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionary'
import { routes } from '@/i18n/routes'
import { budgetLabels } from '@/lib/pricing/budget'
import { pageMetadata } from '@/lib/seo/metadata'
import { calUrl } from '@/lib/site'

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/contact'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const dict = await getDictionary(lang)
  return pageMetadata({
    locale: lang,
    path: routes.contact,
    title: dict.contact.title,
    description: dict.contact.intro,
  })
}

export default async function ContactPage({ params }: PageProps<'/[lang]/contact'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = await getDictionary(lang)
  const booking = calUrl()

  return (
    <div className="gutter-x pt-40 pb-24">
      <LineReveal lines={[dict.contact.title]} className="max-w-6xl text-display font-semibold" />
      <p className="mt-8 max-w-xl text-lg text-muted">{dict.contact.intro}</p>
      <div className="mt-20 grid grid-cols-1 gap-16 md:grid-cols-12">
        {booking ? (
          <div className="md:col-span-4">
            <BookingCard dict={dict} calUrl={booking} />
          </div>
        ) : null}
        <section aria-labelledby="form-title" className="md:col-span-7 md:col-start-6">
          <h2 id="form-title" className="mb-10 text-h3 font-semibold">
            {dict.contact.formTitle}
          </h2>
          <ContactForm
            locale={lang}
            dict={dict.contact}
            budgets={budgetLabels(lang, dict.contact.budgets)}
          />
        </section>
      </div>
    </div>
  )
}
