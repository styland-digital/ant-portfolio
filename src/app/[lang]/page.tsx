import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CallToAction } from '@/components/sections/CallToAction'
import { Hero } from '@/components/sections/Hero'
import { Pillars } from '@/components/sections/Pillars'
import { Process } from '@/components/sections/Process'
import { Label } from '@/components/ui/Label'
import { ProjectIndex } from '@/components/work/ProjectIndex'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionary'
import { localePath, routes } from '@/i18n/routes'
import { loadProjects } from '@/lib/projects/load'
import { featuredProjects } from '@/lib/projects/select'
import { showPlaceholders } from '@/lib/site'

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const [dict, all] = await Promise.all([getDictionary(lang), loadProjects(lang)])
  const featured = featuredProjects(
    all.filter((p) => showPlaceholders() || !p.placeholder),
    6,
  )

  return (
    <>
      <Hero dict={dict.home} />
      <Pillars dict={dict.home} />
      <section aria-labelledby="work-title" className="gutter-x py-20 md:py-28">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <Label index="03">{dict.nav.work}</Label>
            <h2 id="work-title" className="mt-4 text-h2 font-semibold">
              {dict.home.workTitle}
            </h2>
          </div>
          <Link
            href={localePath(lang, routes.work)}
            className="min-h-11 content-center label text-muted hover:text-accent"
          >
            {dict.home.workLink} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ProjectIndex locale={lang} projects={featured} dict={dict} withFilters={false} />
      </section>
      <Process dict={dict.home} />
      <CallToAction locale={lang} dict={dict} />
    </>
  )
}
