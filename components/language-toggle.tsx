'use client'

import { useLocale } from '@/components/locale-provider'
import { type Locale } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const OPTIONS: {
  code: Locale
  short: string
  labelKey: 'viLabel' | 'enLabel' | 'ruLabel'
}[] = [
  { code: 'vi', short: 'VI', labelKey: 'viLabel' },
  { code: 'en', short: 'EN', labelKey: 'enLabel' },
  { code: 'ru', short: 'RU', labelKey: 'ruLabel' }
]

/** Compact VI / EN / RU language toggle matching ThemeToggle's pill aesthetic. */
export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLocale()

  return (
    <div
      role='group'
      aria-label={t.langSwitcher.ariaLabel}
      className={cn(
        'inline-flex h-8 shrink-0 items-center rounded-full border border-border bg-muted p-0.5',
        className
      )}
    >
      {OPTIONS.map((opt) => {
        const active = locale === opt.code
        return (
          <button
            key={opt.code}
            type='button'
            aria-pressed={active}
            title={t.langSwitcher[opt.labelKey]}
            onClick={() => setLocale(opt.code)}
            className={cn(
              'h-6.5 px-2 rounded-full text-[11px] font-bold tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              active
                ? 'bg-card text-primary shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {opt.short}
          </button>
        )
      })}
    </div>
  )
}
