import 'server-only'

import { readdirSync } from 'node:fs'
import { join } from 'node:path'

import type { MDXContent } from 'mdx/types'

import type { Locale } from '@/i18n/config'

import { projectMetaSchema, type ProjectSummary } from './schema'

const CONTENT_DIR = join(process.cwd(), 'content', 'projects')

/** Slugs come from the default-locale folder; check:i18n guarantees parity. */
export function listProjectSlugs(): string[] {
  return readdirSync(join(CONTENT_DIR, 'fr'))
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace(/\.mdx$/, ''))
}

type MdxModule = { default: MDXContent; meta: unknown }

export async function loadProject(
  locale: Locale,
  slug: string,
): Promise<{ meta: ProjectSummary; Content: MDXContent } | undefined> {
  if (!listProjectSlugs().includes(slug)) return undefined
  const mod = (await import(`../../../content/projects/${locale}/${slug}.mdx`)) as MdxModule
  const parsed = projectMetaSchema.safeParse(mod.meta)
  if (!parsed.success) {
    throw new Error(
      `Invalid meta in content/projects/${locale}/${slug}.mdx: ${parsed.error.message}`,
    )
  }
  return { meta: { ...parsed.data, slug }, Content: mod.default }
}

export async function loadProjects(locale: Locale): Promise<ProjectSummary[]> {
  const loaded = await Promise.all(listProjectSlugs().map((slug) => loadProject(locale, slug)))
  return loaded.flatMap((p) => (p ? [p.meta] : []))
}
