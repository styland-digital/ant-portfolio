/**
 * Image protection (right-click, drag, save shortcuts, print, and a blur shield when the
 * window loses focus, which is when most screenshot tools take over).
 *
 * On by default. Set IMAGE_PROTECTION=off (or false / 0) in .env.local or in Vercel to
 * turn it off. Read at build time: the case-study pages are statically generated.
 *
 * A web page cannot truly prevent screenshots or downloads: this only deters casual copying.
 */
const OFF = new Set(['off', 'false', '0', 'no'])

export function imageProtectionEnabled(value = process.env.IMAGE_PROTECTION): boolean {
  return value === undefined || !OFF.has(value.trim().toLowerCase())
}

/** Ctrl/Cmd + S (save page) and Ctrl/Cmd + P (print) are swallowed while protection is on. */
export function isBlockedShortcut(event: {
  key: string
  ctrlKey: boolean
  metaKey: boolean
}): boolean {
  const key = event.key.toLowerCase()
  return (event.ctrlKey || event.metaKey) && (key === 's' || key === 'p')
}
