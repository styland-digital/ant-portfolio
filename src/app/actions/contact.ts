'use server'

import { headers } from 'next/headers'

import { isLocale } from '@/i18n/config'
import { sendContactEmail } from '@/lib/contact/email'
import type { ContactState } from '@/lib/contact/fields'
import { createRateLimiter } from '@/lib/contact/rate-limit'
import { contactSchema, fieldErrors, MIN_FILL_MS } from '@/lib/contact/schema'

const allow = createRateLimiter(3, 10 * 60 * 1000)

function text(data: FormData, key: string): string {
  const v = data.get(key)
  return typeof v === 'string' ? v : ''
}

/** Honeypot filled, or submitted faster than a human could fill the form. */
function looksLikeBot(data: FormData): boolean {
  const startedAt = Number(text(data, 'startedAt'))
  return (
    text(data, 'website') !== '' ||
    !Number.isFinite(startedAt) ||
    Date.now() - startedAt < MIN_FILL_MS
  )
}

async function clientIp(): Promise<string> {
  const h = await headers()
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() ?? h.get('x-real-ip') ?? 'unknown'
}

const RESULT_STATE = {
  sent: { status: 'success' },
  unconfigured: { status: 'error', fields: [], error: 'unavailable' },
  failed: { status: 'error', fields: [], error: 'generic' },
} as const satisfies Record<string, ContactState>

export async function submitContact(_prev: ContactState, data: FormData): Promise<ContactState> {
  // Bots get a fake success so they learn nothing.
  if (looksLikeBot(data)) return { status: 'success' }

  const parsed = contactSchema.safeParse({
    name: text(data, 'name'),
    email: text(data, 'email'),
    company: text(data, 'company'),
    projectType: text(data, 'projectType'),
    budget: text(data, 'budget'),
    message: text(data, 'message'),
  })
  if (!parsed.success) return { status: 'error', fields: fieldErrors(parsed.error) }

  if (!allow(await clientIp())) return { status: 'error', fields: [], error: 'rateLimited' }

  const locale = text(data, 'locale')
  const result = await sendContactEmail(parsed.data, isLocale(locale) ? locale : 'fr')
  return RESULT_STATE[result]
}
