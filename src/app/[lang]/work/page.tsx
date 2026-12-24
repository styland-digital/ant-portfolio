import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { LineReveal } from '@/components/motion/LineReveal'
import { ProjectIndex } from '@/components/work/ProjectIndex'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionary'
import { routes } from '@/i18n/routes'
import { loadProjects } from '@/lib/projects/load'
import { sortProjects } from '@/lib/projects/select'
import { pageMetadata } from '@/lib/seo/metadata'
import { showPlaceholders } from '@/lib/site'

export async function generateMetadata({ params }: PageProps<'/[lang]/work'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const dict = await getDictionary(lang)
  return pageMetadata({
    locale: lang,
    path: routes.work,
    title: dict.work.title,
    description: dict.work.intro,
  })
}

export default async function WorkPage({ params }: PageProps<'/[lang]/work'>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const [dict, all] = await Promise.all([getDictionary(lang), loadProjects(lang)])
  const projects = sortProjects(all.filter((p) => showPlaceholders() || !p.placeholder))

  return (
    <div className="gutter-x pt-40 pb-20">
      <LineReveal lines={[dict.work.title]} className="text-display font-semibold" />
      <p className="mt-8 mb-16 max-w-xl text-lg text-muted">{dict.work.intro}</p>
      <ProjectIndex locale={lang} projects={projects} dict={dict} />
    </div>
  )
}
