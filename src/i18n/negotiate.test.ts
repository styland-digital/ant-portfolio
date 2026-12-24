import { describe, expect, it } from 'vitest'

import { negotiateLocale } from './negotiate'

describe('negotiateLocale', () => {
  it('defaults to French without a header', () => {
    expect(negotiateLocale(null)).toBe('fr')
  })
  it('picks English for an English browser', () => {
    expect(negotiateLocale('en-GB,en;q=0.9')).toBe('en')
  })
  it('picks French for a francophone browser', () => {
    expect(negotiateLocale('fr-CM,fr;q=0.9,en;q=0.5')).toBe('fr')
  })
  it('falls back to French for unsupported languages', () => {
    expect(negotiateLocale('de-DE,de;q=0.9')).toBe('fr')
  })
  it('survives malformed headers', () => {
    expect(negotiateLocale(';;;q=abc')).toBe('fr')
  })
})
