import { describe, expect, it } from 'vitest'

import { imageProtectionEnabled, isBlockedShortcut } from './protection'

describe('image protection switch', () => {
  it('is on by default and for any value other than an explicit off', () => {
    expect(imageProtectionEnabled(undefined)).toBe(true)
    expect(imageProtectionEnabled('on')).toBe(true)
    expect(imageProtectionEnabled('true')).toBe(true)
  })

  it('turns off with off, false, 0 or no, whatever the case', () => {
    for (const value of ['off', 'false', '0', 'no', ' OFF ']) {
      expect(imageProtectionEnabled(value)).toBe(false)
    }
  })

  it('blocks save and print shortcuts only with Ctrl or Cmd', () => {
    expect(isBlockedShortcut({ key: 's', ctrlKey: true, metaKey: false })).toBe(true)
    expect(isBlockedShortcut({ key: 'P', ctrlKey: false, metaKey: true })).toBe(true)
    expect(isBlockedShortcut({ key: 's', ctrlKey: false, metaKey: false })).toBe(false)
    expect(isBlockedShortcut({ key: 'c', ctrlKey: true, metaKey: false })).toBe(false)
  })
})
