import { describe, expect, it } from 'vitest'

import { calUrl } from './site'

describe('calUrl', () => {
  it('builds the booking page from the short form', () => {
    expect(calUrl('studio/30min')).toBe('https://cal.com/studio/30min')
    expect(calUrl('/studio/30min')).toBe('https://cal.com/studio/30min')
  })

  // Regression: a full link pasted from Cal.com used to give https://cal.com/https://cal.com/…
  it('accepts the full link copied from Cal.com', () => {
    expect(calUrl('https://cal.com/studio/30min')).toBe('https://cal.com/studio/30min')
    expect(calUrl(' https://www.cal.com/studio/30min ')).toBe('https://cal.com/studio/30min')
    expect(calUrl('cal.com/studio/30min')).toBe('https://cal.com/studio/30min')
  })

  it('hides the booking card when the link is missing or empty', () => {
    expect(calUrl(undefined)).toBeUndefined()
    expect(calUrl('')).toBeUndefined()
    expect(calUrl('https://cal.com/')).toBeUndefined()
  })
})
