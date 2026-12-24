import { describe, expect, it } from 'vitest'

import { contactSchema, fieldErrors } from './schema'

const valid = {
  name: 'Awa Ndiaye',
  email: 'awa@example.com',
  company: '',
  projectType: 'branding',
  budget: 'medium',
  message: 'We need a full identity for our new coffee brand.',
}

describe('contactSchema', () => {
  it('accepts a valid submission', () => {
    expect(contactSchema.safeParse(valid).success).toBe(true)
  })

  it('strips newlines from single-line fields (header injection)', () => {
    const parsed = contactSchema.parse({ ...valid, name: 'Eve\r\nBcc: x@evil.com' })
    expect(parsed.name).not.toMatch(/[\r\n]/)
  })

  it('rejects invalid email, short message and unknown enums', () => {
    const result = contactSchema.safeParse({
      ...valid,
      email: 'nope',
      message: 'short',
      projectType: 'hack',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(fieldErrors(result.error).sort()).toEqual(['email', 'message', 'projectType'])
    }
  })

  it('bounds the message length', () => {
    expect(contactSchema.safeParse({ ...valid, message: 'x'.repeat(5001) }).success).toBe(false)
  })
})
