export const locales = ['fr', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fr'

/** BCP 47 tags for <html lang>, OpenGraph and hreflang. */
export const localeTags: Record<Locale, string> = { fr: 'fr-FR', en: 'en-US' }

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}
