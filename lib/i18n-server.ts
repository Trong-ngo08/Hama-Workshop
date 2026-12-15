import { cookies, headers } from 'next/headers'
import {
  LOCALE_COOKIE,
  detectLocaleFromAcceptLanguage,
  normalizeLocale,
  type Locale
} from './i18n'

/**
 * Reads the active storefront language on the server:
 * 1. Explicit user choice stored in the `hmw_locale` cookie.
 * 2. Browser `Accept-Language` header on first visit (auto-Russian for RU devices).
 */
export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies()
  const saved = cookieStore.get(LOCALE_COOKIE)?.value
  if (saved) return normalizeLocale(saved)

  const headerStore = await headers()
  return detectLocaleFromAcceptLanguage(headerStore.get('accept-language'))
}
