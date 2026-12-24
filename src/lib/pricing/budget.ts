import { type Locale, localeTags } from '@/i18n/config'
import type { Budget } from '@/lib/contact/schema'

/**
 * The CFA franc (XAF, Central Africa) is pegged to the euro: 1 € = 655.957 FCFA, fixed since
 * 1999. Euro equivalents are therefore exact and never go stale, unlike a floating rate.
 */
export const XAF_PER_EUR = 655.957

type Tier = { readonly min?: number; readonly max?: number }

/** Budget brackets for the contact form, in FCFA. Single source of truth: edit amounts here. */
export const BUDGET_TIERS = {
  small: { max: 500_000 },
  medium: { min: 500_000, max: 2_000_000 },
  large: { min: 2_000_000, max: 10_000_000 },
  xl: { min: 10_000_000 },
} as const satisfies Record<string, Tier>

export type PricedBudget = keyof typeof BUDGET_TIERS

/** Localised templates; `{amount}` is replaced by the formatted amount. */
export type BudgetTemplates = { readonly under: string; readonly over: string }

/** Euro equivalent, rounded to the nearest ten for readability. */
export function xafToEur(xaf: number): number {
  return Math.round(xaf / XAF_PER_EUR / 10) * 10
}

function money(locale: Locale, currency: 'XAF' | 'EUR'): Intl.NumberFormat {
  return new Intl.NumberFormat(localeTags[locale], {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  })
}

/** "500 000 – 2 000 000 FCFA (≈ 760 – 3 050 €)", "Moins de 500 000 FCFA (≈ 760 €)"… */
export function formatBudget(tier: Tier, locale: Locale, templates: BudgetTemplates): string {
  const xaf = money(locale, 'XAF')
  const eur = money(locale, 'EUR')
  const { min, max } = tier
  if (min !== undefined && max !== undefined) {
    return `${xaf.formatRange(min, max)} (≈ ${eur.formatRange(xafToEur(min), xafToEur(max))})`
  }
  const amount = min ?? max ?? 0
  const text = `${xaf.format(amount)} (≈ ${eur.format(xafToEur(amount))})`
  return (min === undefined ? templates.under : templates.over).replace('{amount}', text)
}

/** Every contact-form budget option, labelled for `locale` (computed on the server). */
export function budgetLabels(
  locale: Locale,
  templates: BudgetTemplates & { readonly unknown: string },
): Record<Budget, string> {
  const label = (tier: Tier) => formatBudget(tier, locale, templates)
  return {
    small: label(BUDGET_TIERS.small),
    medium: label(BUDGET_TIERS.medium),
    large: label(BUDGET_TIERS.large),
    xl: label(BUDGET_TIERS.xl),
    unknown: templates.unknown,
  }
}
