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

export function calUrl(): string | undefined {
  const link = process.env.NEXT_PUBLIC_CAL_LINK
  return link ? `https://cal.com/${link.replace(/^\/+/, '')}` : undefined
}

/** The studio's public profiles (shown in the footer). */
export const studioProfiles = { dribbble: 'https://dribbble.com/tfal237' } as const
