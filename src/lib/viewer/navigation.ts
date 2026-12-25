/** Keys the image viewer reacts to, mapped to a move through the project's images. */
export type ViewerMove = 'previous' | 'next' | 'first' | 'last'

const KEYS: Readonly<Record<string, ViewerMove>> = {
  ArrowLeft: 'previous',
  ArrowRight: 'next',
  Home: 'first',
  End: 'last',
}

export function moveForKey(key: string): ViewerMove | undefined {
  return KEYS[key]
}

/** Index after a move. Previous/next wrap around, like a carousel. */
export function moveIndex(index: number, move: ViewerMove, count: number): number {
  if (count <= 0) return 0
  switch (move) {
    case 'first':
      return 0
    case 'last':
      return count - 1
    case 'previous':
      return (index - 1 + count) % count
    case 'next':
      return (index + 1) % count
  }
}

/** Horizontal swipe distance (px) past which a touch gesture changes image. */
export const SWIPE_THRESHOLD = 50

export function moveForSwipe(deltaX: number): ViewerMove | undefined {
  if (deltaX <= -SWIPE_THRESHOLD) return 'next'
  if (deltaX >= SWIPE_THRESHOLD) return 'previous'
  return undefined
}

/** "3 / 11" style counter, from a "{current} / {total}" template. */
export function formatCounter(template: string, index: number, count: number): string {
  return template.replace('{current}', String(index + 1)).replace('{total}', String(count))
}
