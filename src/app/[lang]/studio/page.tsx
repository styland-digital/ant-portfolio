import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { LineReveal } from '@/components/motion/LineReveal'
import { Reveal } from '@/components/motion/Reveal'
import { CallToAction } from '@/components/sections/CallToAction'
import { Label } from '@/components/ui/Label'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionary'
import { routes } from '@/i18n/routes'
import { pageMetadata } from '@/lib/seo/metadata'

export async function generateMetadata({ params }: PageProps<'/[lang]/studio'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const dict = await getDictionary(lang)
  return pageMetadata({
    locale: lang,
    path: routes.studio,
    title: dict.studio.title,
    description: dict.studio.intro,
  })
}

export default async function StudioPage({ params }: PageProps<'/[lang]/studio'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = await getDictionary(lang)
  const s = dict.studio

  return (
    <>
      <div className="gutter-x pt-40 pb-20">
        <LineReveal lines={[s.title]} className="text-display font-semibold" />
        <p className="mt-12 max-w-4xl text-h3 font-medium text-paper/90">{s.intro}</p>
      </div>
      <section aria-labelledby="values-title" className="bg-paper gutter-x py-20 text-ink md:py-28">
        <Label index="01" className="text-muted-paper">
          {s.valuesTitle}
        </Label>
        <h2 id="values-title" className="sr-only">
          {s.valuesTitle}
        </h2>
        <ul className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
          {s.values.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 0.08} className="border-t border-ink/20 pt-6">
              <h3 className="text-h3 font-semibold">{v.title}</h3>
              <p className="mt-3 text-muted-paper">{v.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>
      <section aria-labelledby="capabilities-title" className="gutter-x py-20 md:py-28">
        <Label index="02">{s.capabilitiesTitle}</Label>
        <h2 id="capabilities-title" className="sr-only">
          {s.capabilitiesTitle}
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {s.capabilities.map((c) => (
            <div key={c.title} className="border-t border-line pt-6">
              <h3 className="label text-accent">[{c.title}]</h3>
              <ul className="mt-4 space-y-2 text-lg">
                {c.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <CallToAction locale={lang} dict={dict} />
    </>
  )
}
