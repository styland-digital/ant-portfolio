import { describe, expect, it } from 'vitest'

import { BUDGET_TIERS, formatBudget, xafToEur } from './budget'

const templates = { under: 'Moins de {amount}', over: 'Plus de {amount}' }
const en = { under: 'Under {amount}', over: 'Over {amount}' }
/** Intl uses narrow/no-break spaces; compare on plain spaces. */
const plain = (s: string) => s.replace(/[\u00a0\u202f]/g, ' ')

describe('xafToEur', () => {
  it('uses the fixed CFA franc parity, rounded to tens', () => {
    expect(xafToEur(655_957)).toBe(1000)
    expect(xafToEur(500_000)).toBe(760)
    expect(xafToEur(2_000_000)).toBe(3050)
  })
})

describe('formatBudget', () => {
  it('formats a bounded range in FCFA with its euro equivalent', () => {
    expect(plain(formatBudget(BUDGET_TIERS.medium, 'fr', templates))).toBe(
      '500 000–2 000 000 FCFA (≈ 760–3 050 €)',
    )
  })

  it('uses the "under" template for an open lower bound', () => {
    expect(plain(formatBudget(BUDGET_TIERS.small, 'fr', templates))).toBe(
      'Moins de 500 000 FCFA (≈ 760 €)',
    )
  })

  it('uses the "over" template for an open upper bound, in English formatting', () => {
    expect(plain(formatBudget(BUDGET_TIERS.xl, 'en', en))).toBe('Over FCFA 10,000,000 (≈ €15,240)')
  })

  it('keeps brackets contiguous', () => {
    expect(BUDGET_TIERS.small.max).toBe(BUDGET_TIERS.medium.min)
    expect(BUDGET_TIERS.medium.max).toBe(BUDGET_TIERS.large.min)
    expect(BUDGET_TIERS.large.max).toBe(BUDGET_TIERS.xl.min)
  })
})
