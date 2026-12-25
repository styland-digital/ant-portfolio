import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CaseHeader } from '@/components/case-study/CaseHeader'
import { ClientContact } from '@/components/case-study/ClientContact'
import { ImageViewer } from '@/components/viewer/ImageViewer'
import { ScreenShield } from '@/components/viewer/ScreenShield'
import { ProjectCover } from '@/components/work/ProjectCover'
import { isLocale, locales } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionary'
import { localePath, routes, workPath } from '@/i18n/routes'
import { listProjectSlugs, loadProject, loadProjects } from '@/lib/projects/load'
import { nextProject } from '@/lib/projects/select'
import { pageMetadata } from '@/lib/seo/metadata'
import { showPlaceholders } from '@/lib/site'
import { imageProtectionEnabled } from '@/lib/viewer/protection'

export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((lang) => listProjectSlugs().map((slug) => ({ lang, slug })))
}

type Props = PageProps<'/[lang]/work/[slug]'>

async function resolve(params: Props['params']) {
  const { lang, slug } = await params
  if (!isLocale(lang)) return undefined
  const project = await loadProject(lang, slug)
  if (!project || (project.meta.placeholder && !showPlaceholders())) return undefined
  return { lang, project }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await resolve(params)
  if (!found) return {}
  const { lang, project } = found
  return {
    ...pageMetadata({
      locale: lang,
      path: `${routes.work}/${project.meta.slug}`,
      title: project.meta.title,
      description: project.meta.summary,
    }),
    ...(project.meta.placeholder ? { robots: { index: false } } : {}),
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const found = await resolve(params)
  if (!found) notFound()
  const { lang, project } = found
  const { meta, Content } = project
  const [dict, all] = await Promise.all([getDictionary(lang), loadProjects(lang)])
  const next = nextProject(
    all.filter((p) => showPlaceholders() || !p.placeholder),
    meta.slug,
  )

  const protect = imageProtectionEnabled()

  return (
    <article data-protected={protect ? '' : undefined}>
      {protect ? <ScreenShield /> : null}
      <CaseHeader project={meta} dict={dict} />
      <ProjectCover project={meta} priority className="aspect-[16/9] w-full md:aspect-[21/9]" />
      <div className="grid grid-cols-1 gap-12 gutter-x py-20 md:grid-cols-12">
        {meta.stack.length > 0 ? (
          <aside className="md:col-span-3">
            <h2 className="label text-muted">{dict.caseStudy.stack}</h2>
            <ul className="mt-4 space-y-2 label">
              {meta.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </aside>
        ) : null}
        <div className="prose prose-lg max-w-none prose-invert md:col-span-8 md:col-start-5 prose-headings:font-semibold prose-headings:tracking-tight prose-h2:text-h3 prose-a:text-accent">
          <ImageViewer dict={dict.viewer} protect={protect}>
            <Content />
          </ImageViewer>
        </div>
      </div>
      {meta.contact ? <ClientContact contact={meta.contact} dict={dict.caseStudy} /> : null}
      <nav aria-label={dict.caseStudy.next} className="border-t border-line gutter-x py-16">
        <Link href={localePath(lang, routes.work)} className="label text-muted hover:text-paper">
          ← {dict.caseStudy.back}
        </Link>
        {next ? (
          <Link href={workPath(lang, next.slug)} className="group mt-10 block">
            <span className="label text-muted">{dict.caseStudy.next}</span>
            <span className="mt-4 block text-display font-semibold transition-colors group-hover:text-accent">
              {next.title}
            </span>
          </Link>
        ) : null}
      </nav>
    </article>
  )
}
