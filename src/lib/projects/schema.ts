import { z } from 'zod'

import { categories, disciplines } from './taxonomy'

const hex = z.string().regex(/^#[0-9a-f]{6}$/i, 'Expected a #rrggbb colour')
const phone = z.string().regex(/^\+?[0-9 ]{8,20}$/, 'Expected a phone number')

/** The client's own public contact details, shown only with their agreement. */
const contact = z
  .object({
    phones: z.array(phone).min(1).optional(),
    whatsapp: phone.optional(),
    social: z.string().min(1).max(120).optional(),
    address: z.string().min(1).max(120).optional(),
  })
  .strict()

/** Frontmatter of a case study: `export const meta = { … }` in content/projects/<locale>/<slug>.mdx */
export const projectMetaSchema = z
  .object({
    title: z.string().min(1).max(60),
    client: z.string().min(1).max(80),
    year: z.number().int().min(2015).max(2100),
    category: z.enum(categories),
    disciplines: z.array(z.enum(disciplines)).min(1),
    services: z.array(z.string().min(1)).min(1),
    summary: z.string().min(20).max(220),
    stack: z.array(z.string().min(1)).default([]),
    cover: z.object({ src: z.string().startsWith('/'), alt: z.string().min(1) }).optional(),
    accent: hex,
    liveUrl: z.url().optional(),
    repoUrl: z.url().optional(),
    featured: z.boolean().default(false),
    order: z.number().int().min(0),
    placeholder: z.boolean().default(false),
    /** Unsolicited proposal, never commissioned by the brand: always labelled as such. */
    concept: z.boolean().default(false),
    contact: contact.optional(),
  })
  .strict()

export type ProjectMeta = z.infer<typeof projectMetaSchema>

export type ProjectSummary = ProjectMeta & { slug: string }
