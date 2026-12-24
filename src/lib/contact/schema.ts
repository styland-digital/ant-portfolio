import { z } from 'zod'

export const projectTypes = [
  'branding',
  'packaging',
  'illustration',
  'web',
  'app',
  'campaign',
  'other',
] as const
export const budgets = ['small', 'medium', 'large', 'xl', 'unknown'] as const
export type Budget = (typeof budgets)[number]

/** Minimum time (ms) a human needs to fill the form; faster submissions are bots. */
export const MIN_FILL_MS = 3000

/** Strips CR/LF so values can never inject email headers. */
const singleLine = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min)
    .max(max)
    .transform((v) => v.replace(/[\r\n]+/g, ' '))

export const contactSchema = z.object({
  name: singleLine(2, 100),
  email: z.email().max(254),
  company: z
    .string()
    .trim()
    .max(120)
    .transform((v) => v.replace(/[\r\n]+/g, ' ')),
  projectType: z.enum(projectTypes),
  budget: z.enum(budgets),
  message: z.string().trim().min(20).max(5000),
})

export type ContactInput = z.infer<typeof contactSchema>

/** Field errors map to dictionary keys under contact.errors.* */
export type ContactField = 'name' | 'email' | 'message' | 'projectType' | 'budget'
export type ContactErrorKey = ContactField | 'rateLimited' | 'unavailable' | 'generic'

export type ContactState =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; fields: ContactField[]; error?: ContactErrorKey }

export const initialContactState: ContactState = { status: 'idle' }

export function fieldErrors(error: z.ZodError): ContactField[] {
  const known: readonly string[] = ['name', 'email', 'message', 'projectType', 'budget']
  const fields = error.issues.map((i) => String(i.path[0])).filter((f) => known.includes(f))
  return [...new Set(fields)] as ContactField[]
}
