/**
 * Contact form vocabulary, shared by the client form and the server schema.
 * Deliberately free of zod: this module ships to the browser.
 */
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

/** Field errors map to dictionary keys under contact.errors.* */
export type ContactField = 'name' | 'email' | 'message' | 'projectType' | 'budget'
export type ContactErrorKey = ContactField | 'rateLimited' | 'unavailable' | 'generic'

export type ContactState =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; fields: ContactField[]; error?: ContactErrorKey }

export const initialContactState: ContactState = { status: 'idle' }
