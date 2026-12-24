'use client'

import { useActionState, useState } from 'react'

import { submitContact } from '@/app/actions/contact'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionary'
import {
  type Budget,
  budgets,
  type ContactField,
  initialContactState,
  projectTypes,
} from '@/lib/contact/schema'

import { Field, inputClass } from './Field'

type Props = {
  locale: Locale
  dict: Dictionary['contact']
  /** Budget option labels, formatted on the server (FCFA + euro equivalent). */
  budgets: Record<Budget, string>
}

export function ContactForm({ locale, dict, budgets: budgetText }: Props) {
  const [state, action, pending] = useActionState(submitContact, initialContactState)
  const [startedAt] = useState(() => Date.now())

  if (state.status === 'success') {
    return (
      <p role="status" className="border-t border-line pt-6 text-h3 font-semibold">
        {dict.success}
      </p>
    )
  }

  const fields: ContactField[] = state.status === 'error' ? state.fields : []
  const err = (f: ContactField) => (fields.includes(f) ? dict.errors[f] : undefined)
  const formError = state.status === 'error' && state.error ? dict.errors[state.error] : undefined

  return (
    <form action={action} noValidate className="grid grid-cols-1 gap-8 sm:grid-cols-2">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="startedAt" value={startedAt} />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">{dict.fields.honeypot}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Field id="name" label={dict.fields.name} error={err('name')}>
        {(p) => <input {...p} name="name" autoComplete="name" required className={inputClass} />}
      </Field>
      <Field id="email" label={dict.fields.email} error={err('email')}>
        {(p) => (
          <input
            {...p}
            name="email"
            type="email"
            autoComplete="email"
            required
            className={inputClass}
          />
        )}
      </Field>
      <Field id="company" label={dict.fields.company} className="sm:col-span-2">
        {(p) => <input {...p} name="company" autoComplete="organization" className={inputClass} />}
      </Field>
      <Field id="projectType" label={dict.fields.projectType} error={err('projectType')}>
        {(p) => (
          <select {...p} name="projectType" required defaultValue="" className={inputClass}>
            <option value="" disabled />
            {projectTypes.map((t) => (
              <option key={t} value={t} className="bg-ink">
                {dict.projectTypes[t]}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field id="budget" label={dict.fields.budget} error={err('budget')}>
        {(p) => (
          <select {...p} name="budget" required defaultValue="" className={inputClass}>
            <option value="" disabled />
            {budgets.map((b) => (
              <option key={b} value={b} className="bg-ink">
                {budgetText[b]}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field
        id="message"
        label={dict.fields.message}
        error={err('message')}
        className="sm:col-span-2"
      >
        {(p) => (
          <textarea {...p} name="message" rows={6} required className={`${inputClass} resize-y`} />
        )}
      </Field>

      <div className="flex flex-col items-start gap-4 sm:col-span-2">
        {formError ? (
          <p role="alert" className="text-accent">
            {formError}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 py-3 label text-ink transition-colors hover:bg-paper disabled:opacity-60"
        >
          {pending ? dict.sending : dict.submit}
        </button>
      </div>
    </form>
  )
}
