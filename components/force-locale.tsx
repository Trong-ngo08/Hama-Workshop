'use client'

import { useLocale } from '@/components/locale-provider'
import { LOCALE_COOKIE, type Locale } from '@/lib/i18n'
import { useEffect } from 'react'

/**
 * Syncs the active UI locale when a visitor enters a dedicated language landing
 * page (like `/ru`), so Header, Footer, Calculator and subsequent navigation
 * stay in that language without forcing a redundant server refresh.
 */
export function ForceLocale({ locale }: { locale: Locale }) {
  const { locale: current, setLocale } = useLocale()

  useEffect(() => {
    if (current !== locale) {
      document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; SameSite=Lax`
      document.documentElement.lang = locale
      setLocale(locale)
    }
  }, [current, locale, setLocale])

  return null
}
