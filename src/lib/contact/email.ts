import 'server-only'

import { Resend } from 'resend'

import { budgetLabels } from '@/lib/pricing/budget'

import type { ContactInput } from './schema'

/** The studio inbox reads English labels, with the brackets as they stood when sent. */
const EMAIL_BUDGETS = budgetLabels('en', {
  under: 'Under {amount}',
  over: 'Over {amount}',
  unknown: 'To be defined',
})

type SendResult = 'sent' | 'unconfigured' | 'failed'

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

/** Sends the lead to the studio inbox. User input is never used in `from`, only in `replyTo`. */
export async function sendContactEmail(input: ContactInput, locale: string): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !from || !to) return 'unconfigured'

  const rows: [string, string][] = [
    ['Name', input.name],
    ['Email', input.email],
    ['Company', input.company || '—'],
    ['Project type', input.projectType],
    ['Budget', EMAIL_BUDGETS[input.budget]],
    ['Locale', locale],
  ]
  const html = `<table>${rows
    .map(([k, v]) => `<tr><th align="left">${k}</th><td>${escapeHtml(v)}</td></tr>`)
    .join('')}</table><p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>`

  const { error } = await new Resend(apiKey).emails.send({
    from,
    to: [to],
    replyTo: input.email,
    subject: `[Styland Digital] ${input.projectType} — ${input.name}`,
    html,
    text: `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${input.message}`,
  })
  if (error) {
    console.error('Resend error', error.name)
    return 'failed'
  }
  return 'sent'
}
