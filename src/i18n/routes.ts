import { type Locale, locales } from './config'

/** Site sections. Paths are shared between locales to keep URLs predictable. */
export const routes = {
  home: '/',
  work: '/work',
  studio: '/studio',
  contact: '/contact',
} as const

/** Prefix an internal path with the locale: localePath('fr', '/work') → '/fr/work'. */
export function localePath(locale: Locale, path = '/'): string {
  const clean = path === '/' ? '' : `/${path.replace(/^\/+/, '')}`
  return `/${locale}${clean}`
}

/** Swap the locale segment of a pathname, keeping the rest: '/fr/work/x' → '/en/work/x'. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const segments = pathname.split('/')
  const first = segments[1] ?? ''
  if ((locales as readonly string[]).includes(first)) {
    segments[1] = target
    return segments.join('/') || `/${target}`
  }
  return localePath(target, pathname)
}

export function workPath(locale: Locale, slug: string): string {
  return localePath(locale, `${routes.work}/${slug}`)
}
