import type { MetadataRoute } from 'next'

import { locales, localeTags } from '@/i18n/config'
import { localePath, routes, workPath } from '@/i18n/routes'
import { loadProjects } from '@/lib/projects/load'
import { showPlaceholders, siteUrl } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl()
  const abs = (path: string) => new URL(path, base).toString()
  const alternates = (build: (l: (typeof locales)[number]) => string) => ({
    languages: Object.fromEntries(locales.map((l) => [localeTags[l], abs(build(l))])),
  })

  const pages = Object.values(routes).map((path) => ({
    url: abs(localePath('fr', path)),
    alternates: alternates((l) => localePath(l, path)),
  }))

  const projects = (await loadProjects('fr')).filter((p) => showPlaceholders() || !p.placeholder)
  const studies = projects.map((p) => ({
    url: abs(workPath('fr', p.slug)),
    alternates: alternates((l) => workPath(l, p.slug)),
  }))

  return [...pages, ...studies]
}
