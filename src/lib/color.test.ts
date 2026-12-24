import { describe, expect, it } from 'vitest'

import { contrastRatio, readableOn } from './color'

describe('contrastRatio', () => {
  it('is 21 for black on white and symmetric', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1)
    expect(contrastRatio('#ffffff', '#000000')).toBeCloseTo(21, 1)
  })
  it('meets AA for the brand accent on ink (ADR 0001)', () => {
    expect(contrastRatio('#ff3d7f', '#141413')).toBeGreaterThan(4.5)
  })
})

describe('readableOn', () => {
  it('uses ink on light accents and paper on dark ones', () => {
    expect(readableOn('#c8ff3d')).toBe('#141413')
    expect(readableOn('#1a237e')).toBe('#eceae4')
  })
  it('always yields at least AA large-text contrast for project accents', () => {
    for (const bg of ['#c8ff3d', '#7ad7ff', '#ff6b3d', '#3dffa2', '#e8e4dc', '#d9c7a7']) {
      expect(contrastRatio(bg, readableOn(bg))).toBeGreaterThan(4.5)
    }
  })
})
