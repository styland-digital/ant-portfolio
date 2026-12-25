/** Canonical origin. Set NEXT_PUBLIC_SITE_URL in Vercel; falls back to the Vercel URL, then localhost. */
export function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return new URL(explicit)
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL
  if (vercel) return new URL(`https://${vercel}`)
  return new URL('http://localhost:3000')
}

/** Placeholders (case studies awaiting content) are visible everywhere except production. */
export function showPlaceholders(): boolean {
  return process.env.VERCEL_ENV !== 'production'
}

/**
 * Cal.com booking page from NEXT_PUBLIC_CAL_LINK: either the short form (`studio/30min`) or the
 * full link copied from Cal.com (`https://cal.com/studio/30min`). Read at build time.
 */
export function calUrl(link = process.env.NEXT_PUBLIC_CAL_LINK): string | undefined {
  const path = link
    ?.trim()
    .replace(/^(?:https?:\/\/)?(?:www\.)?cal\.com(?=\/|$)/i, '')
    .replace(/^\/+/, '')
  return path ? `https://cal.com/${path}` : undefined
}

/** The studio's public profiles (shown in the footer). */
export const studioProfiles = { dribbble: 'https://dribbble.com/tfal237' } as const
