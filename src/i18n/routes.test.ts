import { describe, expect, it } from 'vitest'

import { localePath, switchLocalePath, workPath } from './routes'

describe('localePath', () => {
  it('prefixes the root without a trailing slash', () => {
    expect(localePath('fr', '/')).toBe('/fr')
    expect(localePath('en')).toBe('/en')
  })
  it('normalises leading slashes', () => {
    expect(localePath('en', 'work')).toBe('/en/work')
    expect(localePath('en', '//work')).toBe('/en/work')
  })
})

describe('switchLocalePath', () => {
  it('replaces the locale segment and keeps the rest', () => {
    expect(switchLocalePath('/fr/work/fintrack', 'en')).toBe('/en/work/fintrack')
    expect(switchLocalePath('/en', 'fr')).toBe('/fr')
  })
  it('adds a locale when the path has none', () => {
    expect(switchLocalePath('/work', 'fr')).toBe('/fr/work')
  })
})

describe('workPath', () => {
  it('builds a case-study URL', () => {
    expect(workPath('fr', 'vectra')).toBe('/fr/work/vectra')
  })
})
