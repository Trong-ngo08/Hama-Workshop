'use client'

import { useLocale } from '@/components/locale-provider'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { formatDurationLocale, formatKgLocale } from '@/lib/i18n'
import {
  MIN_ORDER,
  PRICE_PER_HOUR,
  DEPOSIT,
  GRAM_PRICE_TIERS,
  convertToPetg,
  formatNumber,
  formatVnd,
  petgTimeFactor,
  quote,
  type FilamentUsage
} from '@/lib/print-quote'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'
import {
  Calculator,
  Info,
  Loader2,
  RotateCcw,
  Star
} from 'lucide-react'
import { useRef, useState } from 'react'

interface MakerWorldInstance {
  id: number
  title: string
  weight: number
  predictionHours: number
  printCount: number
  rating: number | null
  filaments: FilamentUsage[]
}

interface MakerWorldDesign {
  title: string
  url: string
  recommended: number
  instances: MakerWorldInstance[]
}

/** PETG grams, print hours and price for one MakerWorld print file. */
function quoteInstance(inst: MakerWorldInstance) {
  const usage: FilamentUsage[] = inst.filaments.length
    ? inst.filaments
    : [{ type: 'PLA', grams: inst.weight }]
  const filaments = convertToPetg(usage)
  const grams = filaments.reduce((s, f) => s + f.petgGrams, 0)
  const hours = inst.predictionHours * petgTimeFactor(usage)
  return {
    id: inst.id,
    title: inst.title,
    printCount: inst.printCount,
    rating: inst.rating,
    grams,
    hours,
    converted: filaments.filter((f) => f.base !== 'PETG').map((f) => f.base)
  }
}

/** Cheapest plastic price, reached by the largest orders. */
const LOWEST_GRAM_PRICE = GRAM_PRICE_TIERS[0].price

/**
 * One-line price summary with a "Chi tiết" button. The full price table opens
 * on hover, and on tap or keyboard focus for touch screens.
 */
function PriceSummary() {
  const { locale, t } = useLocale()
  const c = t.calculator
  const [open, setOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  // A short delay lets the pointer cross the gap from the button to the table.
  const show = () => {
    clearTimeout(closeTimer.current)
    setOpen(true)
  }
  const hide = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 150)
  }
  const tiers = [...GRAM_PRICE_TIERS].reverse()

  return (
    <div className='flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-lg bg-muted/60 px-3 py-2'>
      <div>
        <p className='text-sm text-foreground'>
          {c.priceFromPrefix}{' '}
          <b className='text-primary'>
            {formatVnd(LOWEST_GRAM_PRICE)}/{c.perGramUnit}
          </b>{' '}
          {c.priceFromSuffix}
        </p>
        <p className='text-xs text-muted-foreground'>{c.shippingExcluded}</p>
      </div>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          className={buttonVariants({
            variant: 'outline',
            size: 'sm',
            className: 'h-7 gap-1 px-2.5 text-xs'
          })}
          onMouseEnter={show}
          onMouseLeave={hide}
        >
          <Info className='w-3.5 h-3.5' />
          {c.detailsBtn}
        </PopoverTrigger>
        <PopoverContent
          align='end'
          className='w-80 space-y-3 text-xs'
          onMouseEnter={show}
          onMouseLeave={hide}
        >
          <p className='text-sm font-bold text-foreground'>{c.priceTableTitle}</p>
          <table className='w-full'>
            <thead>
              <tr className='border-b border-border text-left text-muted-foreground'>
                <th className='pb-1 font-medium'>{c.colTotalPlastic}</th>
                <th className='pb-1 text-right font-medium'>{c.colPlasticPrice}</th>
              </tr>
            </thead>
            <tbody>
              {tiers.map((tier) => (
                <tr key={tier.fromGrams} className='border-b border-border/50'>
                  <td className='py-1'>
                    {tier.fromGrams === 0
                      ? `${c.underPrefix} ${formatKgLocale(tiers[1].fromGrams, locale)}`
                      : `${c.fromPrefix} ${formatKgLocale(tier.fromGrams, locale)}`}
                  </td>
                  <td className='py-1 text-right font-semibold text-primary'>
                    {formatVnd(tier.price)}/{c.perGramUnit}
                  </td>
                </tr>
              ))}
              <tr>
                <td className='pt-1'>{c.machineHourLabel}</td>
                <td className='pt-1 text-right font-semibold text-foreground'>
                  {formatVnd(PRICE_PER_HOUR)}/{c.perHourUnit}
                </td>
              </tr>
            </tbody>
          </table>
          <ul className='list-disc space-y-0.5 pl-4 text-muted-foreground'>
            <li>{c.formulaNote}</li>
            <li>{c.petgNote}</li>
            <li>
              {c.depositRulePrefix} {formatKgLocale(DEPOSIT.fromGrams, locale)}{' '}
              {c.depositRuleMid} {DEPOSIT.percent}%.
            </li>
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  )
}

/**
 * Price of an order of `quantity` copies of one print. The
 * plastic price tier and deposit follow the plastic of the whole order.
 */
function orderQuote(grams: number, hours: number, quantity: number) {
  return quote(grams * quantity, hours * quantity)
}

/** Plastic, machine time, total and deposit for `quantity` copies of one print. */
function QuoteBreakdown({
  grams,
  hours,
  quantity
}: {
  grams: number
  hours: number
  quantity: number
}) {
  const { locale, t } = useLocale()
  const c = t.calculator
  const price = orderQuote(grams, hours, quantity)
  const unit = quote(grams, hours)
  const totalGrams = grams * quantity
  const times = quantity > 1 ? `${quantity} × ` : ''
  return (
    <>
      <dl className='font-mono text-xs text-muted-foreground space-y-0.5'>
        <div className='flex justify-between gap-3'>
          <dt>
            {c.breakdownPlastic} {times}
            {formatNumber(grams)} {c.perGramUnit} × {formatVnd(price.pricePerGram)}
          </dt>
          <dd className='whitespace-nowrap'>{formatVnd(price.materialCost)}</dd>
        </div>
        <div className='flex justify-between gap-3'>
          <dt>
            {c.breakdownPrint} {times}
            {formatDurationLocale(hours, locale)} ({formatNumber(hours, 2)}{' '}
            {c.breakdownHoursUnit} × {formatVnd(PRICE_PER_HOUR)})
          </dt>
          <dd className='whitespace-nowrap'>{formatVnd(price.timeCost)}</dd>
        </div>
        <div className='flex justify-between gap-3 border-t border-border pt-0.5 font-semibold text-foreground'>
          <dt>
            {c.breakdownTotal}
            {quantity > 1 ? ` ${quantity} ${c.piecesUnit}` : ''} {c.breakdownRounded}
          </dt>
          <dd className='whitespace-nowrap'>{formatVnd(price.final)}</dd>
        </div>
        {quantity > 1 && (
          <div className='flex justify-between gap-3'>
            <dt>{c.breakdownEach}</dt>
            <dd className='whitespace-nowrap'>
              {formatVnd(price.final / quantity)}
            </dd>
          </div>
        )}
      </dl>
      {price.deposit > 0 && (
        <p className='rounded-lg bg-primary/10 px-2 py-1.5 text-xs text-foreground'>
          {c.depositCalloutPrefix} {formatKgLocale(DEPOSIT.fromGrams, locale)}{' '}
          {c.depositCalloutMid}{' '}
          <b>
            {DEPOSIT.percent}% ({formatVnd(price.deposit)})
          </b>
          {c.depositCalloutSuffix}
        </p>
      )}
      {totalGrams > 0 && totalGrams < 200 && (
        <p className='rounded-lg bg-amber-500/10 px-2 py-1.5 text-xs text-amber-800 dark:text-amber-300'>
          {c.fullPrepayUnder200g}
        </p>
      )}
      {price.belowMinimum && (
        <p className='rounded-lg bg-amber-500/10 px-2 py-1.5 text-xs text-amber-800 dark:text-amber-300'>
          {c.minOrderPrefix} {formatVnd(MIN_ORDER)}
          {c.minOrderMid}{' '}
          <b>
            {unit.minQuantity} {c.minOrderItems}
          </b>{' '}
          ({unit.minQuantity} × {formatVnd(unit.final)} ={' '}
          {formatVnd(unit.minQuantity * unit.final)}).
        </p>
      )}
    </>
  )
}

/** Compact quote card, sized to sit under the hero copy: paste a MakerWorld link or type weight and print time. */
export function PrintQuoteCalculator() {
  const { t } = useLocale()
  const c = t.calculator
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [link, setLink] = useState('')
  const [design, setDesign] = useState<MakerWorldDesign | null>(null)
  const [mode, setMode] = useState<'link' | 'manual'>('link')
  const [gramsInput, setGramsInput] = useState('')
  const [printHours, setPrintHours] = useState('')
  const [printMinutes, setPrintMinutes] = useState('')
  const [quantityInput, setQuantityInput] = useState('1')

  const handleLink = async () => {
    if (!link.trim()) return
    setError(null)
    setDesign(null)
    setLoading(true)
    try {
      const res = await fetch(
        `/api/makerworld?url=${encodeURIComponent(link.trim())}`
      )
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setDesign(data)
    } catch (e) {
      setError(
        e instanceof Error && e.message ? e.message : c.fetchError
      )
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setDesign(null)
    setLink('')
    setError(null)
  }

  // The recommended file goes first so customers see it before the rest.
  const quotes = (design?.instances.map(quoteInstance) ?? []).sort(
    (a, b) =>
      Number(b.id === design?.recommended) -
      Number(a.id === design?.recommended)
  )
  const converted = [...new Set(quotes.flatMap((q) => q.converted))]

  // Manual mode: weight in grams and print time typed by the customer.
  // Accepts "1,5" as well as "1.5".
  const toNumber = (v: string) => Math.max(0, Number(v.replace(',', '.')) || 0)
  const manualGrams = toNumber(gramsInput)
  const manualHours = toNumber(printHours) + toNumber(printMinutes) / 60
  // Copies of the same print in one order; at least 1.
  const quantity = Math.max(1, Math.floor(toNumber(quantityInput)))
  const setQuantity = (n: number) => setQuantityInput(String(Math.max(1, n)))
  // Small quantity box, shown next to the link field or the weight and time.
  const quantityBox = (
    <Input
      id='print-quantity'
      inputMode='numeric'
      title={c.quantityTitle}
      value={quantityInput}
      onChange={(e) => setQuantityInput(e.target.value.replace(/\D/g, ''))}
      onBlur={() => setQuantity(quantity)}
      className='bg-background text-center'
    />
  )
  const manualQuote =
    manualGrams > 0 || manualHours > 0
      ? orderQuote(manualGrams, manualHours, quantity)
      : null

  return (
    <div
      id='tinh-gia'
      className='scroll-mt-28 rounded-2xl border border-border bg-card/90 backdrop-blur-sm p-5 tech-shadow space-y-4'
    >
      <div className='flex items-center gap-3'>
        <div className='w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0'>
          <Calculator className='w-4 h-4 text-primary' />
        </div>
        <div>
          <p className='font-bold text-foreground leading-tight'>
            {c.title}
          </p>
          <p className='text-xs text-muted-foreground'>{c.subtitle}</p>
        </div>
      </div>

      <div
        role='tablist'
        aria-label={c.tabAriaLabel}
        className='grid grid-cols-2 gap-1 rounded-lg bg-muted p-1 text-sm'
      >
        {(
          [
            ['link', c.tabLink],
            ['manual', c.tabManual]
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type='button'
            role='tab'
            aria-selected={mode === value}
            onClick={() => setMode(value)}
            className={
              mode === value
                ? 'rounded-md bg-background px-3 py-1.5 font-semibold text-foreground shadow-sm'
                : 'rounded-md px-3 py-1.5 text-muted-foreground hover:text-foreground transition-colors'
            }
          >
            {label}
          </button>
        ))}
      </div>

      {mode === 'manual' ? (
        <div className='space-y-3'>
          <div className='grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.9fr)] gap-2'>
            <label className='space-y-1 text-xs text-muted-foreground'>
              <span>{c.plasticLabel}</span>
              <Input
                inputMode='decimal'
                value={gramsInput}
                onChange={(e) => setGramsInput(e.target.value)}
                placeholder={c.plasticPlaceholder}
                className='bg-background'
              />
            </label>
            <label className='space-y-1 text-xs text-muted-foreground'>
              <span>{c.hoursLabel}</span>
              <Input
                inputMode='decimal'
                value={printHours}
                onChange={(e) => setPrintHours(e.target.value)}
                placeholder={c.hoursPlaceholder}
                className='bg-background'
              />
            </label>
            <label className='space-y-1 text-xs text-muted-foreground'>
              <span>{c.minutesLabel}</span>
              <Input
                inputMode='numeric'
                value={printMinutes}
                onChange={(e) => setPrintMinutes(e.target.value)}
                placeholder={c.minutesPlaceholder}
                className='bg-background'
              />
            </label>
            <label className='space-y-1 text-xs text-muted-foreground'>
              <span>{c.quantityLabel}</span>
              {quantityBox}
            </label>
          </div>
          {manualQuote ? (
            <div className='rounded-xl border-2 border-primary bg-primary/5 p-3 space-y-1.5 text-sm'>
              <div className='flex items-start justify-between gap-3'>
                <p className='font-medium text-foreground'>
                  {c.estimatedPrice}
                  {quantity > 1 ? ` (${quantity} ${c.piecesUnit})` : ''}
                </p>
                <p className='font-bold text-primary whitespace-nowrap'>
                  ≈ {formatVnd(manualQuote.final)}
                </p>
              </div>
              <QuoteBreakdown
                grams={manualGrams}
                hours={manualHours}
                quantity={quantity}
              />
            </div>
          ) : null}
          <p className='text-xs text-muted-foreground leading-relaxed'>
            {c.slicerHint}
          </p>
        </div>
      ) : (
        <>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleLink()
            }}
            className='flex gap-2'
          >
            <Input
              aria-label={c.linkAriaLabel}
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder={c.linkPlaceholder}
              className='bg-background'
            />
            <label className='flex shrink-0 items-center gap-1 text-xs text-muted-foreground'>
              <span>{c.quantityShort}</span>
              <span className='w-12'>{quantityBox}</span>
            </label>
            <Button type='submit' disabled={loading || !link.trim()}>
              {loading ? (
                <Loader2 className='w-4 h-4 animate-spin' />
              ) : (
                c.calculateBtn
              )}
            </Button>
          </form>

          {error && (
            <p className='text-sm text-destructive' role='alert'>
              {error}
            </p>
          )}

          {!design || quotes.length === 0 ? null : (
            <div className='space-y-3 text-sm'>
              <div className='flex items-center justify-between gap-3'>
                <p className='font-semibold text-foreground'>
                  {design.title}
                  <span className='font-normal text-muted-foreground'>
                    {' '}
                    · {quotes.length} {c.printFilesSuffix}
                  </span>
                </p>
                <Button
                  variant='outline'
                  size='icon'
                  onClick={reset}
                  title={c.resetTitle}
                  className='shrink-0'
                >
                  <RotateCcw className='w-4 h-4' />
                </Button>
              </div>

              <ul className='space-y-2'>
                {quotes.map((q) => {
                  const recommended = q.id === design.recommended
                  return (
                    <li
                      key={q.id}
                      className={
                        recommended
                          ? 'rounded-xl border-2 border-primary bg-primary/5 p-3 space-y-1.5'
                          : 'rounded-xl border border-border bg-background p-3 space-y-1.5'
                      }
                    >
                      {recommended && (
                        <p className='flex flex-wrap items-center gap-x-2 gap-y-1 text-xs'>
                          <span className='inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 font-semibold text-primary-foreground'>
                            <Star className='w-3 h-3 fill-current' />
                            {c.recommendedBadge}
                          </span>
                          <span className='text-muted-foreground'>
                            {c.mostPrintedPrefix} ({formatNumber(q.printCount)}{' '}
                            {c.printsUnit}
                            {q.rating ? `, ${q.rating.toFixed(1)}★` : ''})
                          </span>
                        </p>
                      )}
                      <div className='flex items-start justify-between gap-3'>
                        <p className='font-medium text-foreground leading-snug'>
                          {q.title}
                        </p>
                        <p className='font-bold text-primary whitespace-nowrap'>
                          ≈{' '}
                          {formatVnd(
                            orderQuote(q.grams, q.hours, quantity).final
                          )}
                        </p>
                      </div>
                      <QuoteBreakdown
                        grams={q.grams}
                        hours={q.hours}
                        quantity={quantity}
                      />
                    </li>
                  )
                })}
              </ul>

              <p className='text-xs text-muted-foreground'>
                <span className='font-semibold text-foreground'>
                  {c.profileNoticeBold}
                </span>{' '}
                {converted.length > 0 &&
                  `${c.convertedPrefix} ${converted.join(', ')} ${c.convertedSuffix} `}
                {c.postProcessingNote}
              </p>
              <p className='text-sm font-medium text-foreground'>
                {c.ctaNote}
              </p>
            </div>
          )}
        </>
      )}

      <PriceSummary />
    </div>
  )
}
