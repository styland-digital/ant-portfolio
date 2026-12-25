import { describe, expect, it } from 'vitest'

import { formatCounter, moveForKey, moveForSwipe, moveIndex, SWIPE_THRESHOLD } from './navigation'

describe('image viewer navigation', () => {
  it('maps arrow, Home and End keys and ignores the rest', () => {
    expect(moveForKey('ArrowLeft')).toBe('previous')
    expect(moveForKey('ArrowRight')).toBe('next')
    expect(moveForKey('Home')).toBe('first')
    expect(moveForKey('End')).toBe('last')
    expect(moveForKey('a')).toBeUndefined()
  })

  it('wraps around at both ends', () => {
    expect(moveIndex(10, 'next', 11)).toBe(0)
    expect(moveIndex(0, 'previous', 11)).toBe(10)
    expect(moveIndex(4, 'next', 11)).toBe(5)
    expect(moveIndex(4, 'first', 11)).toBe(0)
    expect(moveIndex(4, 'last', 11)).toBe(10)
    expect(moveIndex(3, 'next', 0)).toBe(0)
  })

  it('turns a long enough horizontal swipe into a move', () => {
    expect(moveForSwipe(-SWIPE_THRESHOLD)).toBe('next')
    expect(moveForSwipe(SWIPE_THRESHOLD + 1)).toBe('previous')
    expect(moveForSwipe(SWIPE_THRESHOLD - 1)).toBeUndefined()
  })

  it('formats the counter from a template', () => {
    expect(formatCounter('{current} / {total}', 2, 11)).toBe('3 / 11')
  })
})
