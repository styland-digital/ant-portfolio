import { describe, expect, it } from 'vitest'

import { createRateLimiter } from './rate-limit'

describe('createRateLimiter', () => {
  it('allows up to the limit then blocks within the window', () => {
    const allow = createRateLimiter(2, 1000)
    expect(allow('ip', 0)).toBe(true)
    expect(allow('ip', 10)).toBe(true)
    expect(allow('ip', 20)).toBe(false)
  })

  it('resets after the window and isolates keys', () => {
    const allow = createRateLimiter(1, 1000)
    expect(allow('a', 0)).toBe(true)
    expect(allow('b', 0)).toBe(true)
    expect(allow('a', 500)).toBe(false)
    expect(allow('a', 1000)).toBe(true)
  })
})
