import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'

import { defaultLocale, type Locale, locales } from './config'

/** Pick the best supported locale from an Accept-Language header. */
export function negotiateLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale
  const languages = new Negotiator({ headers: { 'accept-language': acceptLanguage } }).languages()
  try {
    return match(languages, [...locales], defaultLocale) as Locale
  } catch {
    return defaultLocale
  }
}
