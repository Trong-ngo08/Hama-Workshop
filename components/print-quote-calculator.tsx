'use client'

import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  MIN_ORDER,
  PRICE_PER_HOUR,
  DEPOSIT,
  GRAM_PRICE_TIERS,
  convertToPetg,
  formatDuration,
  formatKg,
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
  Minus,
  Plus,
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
    <div className='flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/60 px-3 py-2'>
      <p className='text-sm text-foreground'>
        Giá in chỉ từ{' '}
        <b className='text-primary'>{formatVnd(LOWEST_GRAM_PRICE)}/g</b> nhựa
      </p>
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
          Chi tiết
        </PopoverTrigger>
        <PopoverContent
          align='end'
          className='w-80 space-y-3 text-xs'
          onMouseEnter={show}
          onMouseLeave={hide}
        >
          <p className='text-sm font-bold text-foreground'>Bảng giá in 3D</p>
          <table className='w-full'>
            <thead>
              <tr className='border-b border-border text-left text-muted-foreground'>
                <th className='pb-1 font-medium'>Tổng nhựa cả đơn</th>
                <th className='pb-1 text-right font-medium'>Giá nhựa</th>
              </tr>
            </thead>
            <tbody>
              {tiers.map((t) => (
                <tr key={t.fromGrams} className='border-b border-border/50'>
                  <td className='py-1'>
                    {t.fromGrams === 0
                      ? `Dưới ${formatKg(tiers[1].fromGrams)}`
                      : `Từ ${formatKg(t.fromGrams)}`}
                  </td>
                  <td className='py-1 text-right font-semibold text-primary'>
                    {formatVnd(t.price)}/g
                  </td>
                </tr>
              ))}
              <tr>
                <td className='pt-1'>Giờ máy in</td>
                <td className='pt-1 text-right font-semibold text-foreground'>
                  {formatVnd(PRICE_PER_HOUR)}/giờ
                </td>
              </tr>
            </tbody>
          </table>
          <ul className='list-disc space-y-0.5 pl-4 text-muted-foreground'>
            <li>
              Giá = số gam nhựa × giá nhựa + số giờ in ×{' '}
              {formatVnd(PRICE_PER_HOUR)}, làm tròn đến 1.000đ.
            </li>
            <li>Một giá nhựa cho toàn bộ số gram, theo tổng nhựa cả đơn.</li>
            <li>Nhựa PETG. Nhận đơn theo yêu cầu từ {formatVnd(MIN_ORDER)}.</li>
            <li>
              Đơn từ {formatKg(DEPOSIT.fromGrams)} nhựa chỉ cần cọc{' '}
              {DEPOSIT.percent}%.
            </li>
            <li>Phí ship tính riêng theo kiện thực tế.</li>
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
  const price = orderQuote(grams, hours, quantity)
  const unit = quote(grams, hours)
  const times = quantity > 1 ? `${quantity} × ` : ''
  return (
    <>
      <dl className='font-mono text-xs text-muted-foreground space-y-0.5'>
        <div className='flex justify-between gap-3'>
          <dt>
            Nhựa: {times}
            {formatNumber(grams)} g × {formatVnd(price.pricePerGram)}
          </dt>
          <dd className='whitespace-nowrap'>{formatVnd(price.materialCost)}</dd>
        </div>
        <div className='flex justify-between gap-3'>
          <dt>
            In: {times}
            {formatDuration(hours)} ({formatNumber(hours, 2)} giờ ×{' '}
            {formatVnd(PRICE_PER_HOUR)})
          </dt>
          <dd className='whitespace-nowrap'>{formatVnd(price.timeCost)}</dd>
        </div>
        <div className='flex justify-between gap-3 border-t border-border pt-0.5 font-semibold text-foreground'>
          <dt>Tổng{quantity > 1 ? ` ${quantity} chiếc` : ''} (làm tròn)</dt>
          <dd className='whitespace-nowrap'>{formatVnd(price.final)}</dd>
        </div>
        {quantity > 1 && (
          <div className='flex justify-between gap-3'>
            <dt>Mỗi chiếc khoảng</dt>
            <dd className='whitespace-nowrap'>
              {formatVnd(price.final / quantity)}
            </dd>
          </div>
        )}
      </dl>
      {price.deposit > 0 && (
        <p className='rounded-lg bg-primary/10 px-2 py-1.5 text-xs text-foreground'>
          Đơn từ {formatKg(DEPOSIT.fromGrams)} nhựa chỉ cần cọc trước{' '}
          <b>
            {DEPOSIT.percent}% ({formatVnd(price.deposit)})
          </b>
          , phần còn lại thanh toán khi nhận hàng.
        </p>
      )}
      {price.belowMinimum && (
        <p className='rounded-lg bg-amber-500/10 px-2 py-1.5 text-xs text-amber-800 dark:text-amber-300'>
          Shop nhận in theo yêu cầu từ {formatVnd(MIN_ORDER)}, nên bạn cần đặt
          ít nhất <b>{unit.minQuantity} sản phẩm này</b> ({unit.minQuantity} ×{' '}
          {formatVnd(unit.final)} = {formatVnd(unit.minQuantity * unit.final)}).
        </p>
      )}
    </>
  )
}

/** Compact quote card, sized to sit under the hero copy: paste a MakerWorld link or type weight and print time. */
export function PrintQuoteCalculator() {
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
        e instanceof Error && e.message
          ? e.message
          : 'Không lấy được dữ liệu từ MakerWorld.'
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
            Tính giá in nhanh
          </p>
          <p className='text-xs text-muted-foreground'>
            Dán link mẫu MakerWorld hoặc tự nhập số gam nhựa và thời gian in
          </p>
        </div>
      </div>

      <div
        role='tablist'
        aria-label='Cách tính giá'
        className='grid grid-cols-2 gap-1 rounded-lg bg-muted p-1 text-sm'
      >
        {(
          [
            ['link', 'Dán link MakerWorld'],
            ['manual', 'Nhập gam & thời gian']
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

      <div className='flex items-center justify-between gap-3'>
        <label
          htmlFor='print-quantity'
          className='text-sm font-medium text-foreground'
        >
          Số lượng in
          <span className='block text-xs font-normal text-muted-foreground'>
            Số chiếc in của cùng một mẫu
          </span>
        </label>
        <div className='flex items-center gap-1'>
          <Button
            type='button'
            variant='outline'
            size='icon'
            onClick={() => setQuantity(quantity - 1)}
            disabled={quantity <= 1}
            aria-label='Bớt 1 chiếc'
          >
            <Minus className='w-4 h-4' />
          </Button>
          <Input
            id='print-quantity'
            inputMode='numeric'
            value={quantityInput}
            onChange={(e) =>
              setQuantityInput(e.target.value.replace(/\D/g, ''))
            }
            onBlur={() => setQuantity(quantity)}
            className='w-16 bg-background text-center'
          />
          <Button
            type='button'
            variant='outline'
            size='icon'
            onClick={() => setQuantity(quantity + 1)}
            aria-label='Thêm 1 chiếc'
          >
            <Plus className='w-4 h-4' />
          </Button>
        </div>
      </div>

      {mode === 'manual' ? (
        <div className='space-y-3'>
          <div className='grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] gap-2'>
            <label className='space-y-1 text-xs text-muted-foreground'>
              <span>Nhựa (g)</span>
              <Input
                inputMode='decimal'
                value={gramsInput}
                onChange={(e) => setGramsInput(e.target.value)}
                placeholder='VD: 250'
                className='bg-background'
              />
            </label>
            <label className='space-y-1 text-xs text-muted-foreground'>
              <span>Giờ in</span>
              <Input
                inputMode='decimal'
                value={printHours}
                onChange={(e) => setPrintHours(e.target.value)}
                placeholder='VD: 5'
                className='bg-background'
              />
            </label>
            <label className='space-y-1 text-xs text-muted-foreground'>
              <span>Phút</span>
              <Input
                inputMode='numeric'
                value={printMinutes}
                onChange={(e) => setPrintMinutes(e.target.value)}
                placeholder='VD: 30'
                className='bg-background'
              />
            </label>
          </div>
          {manualQuote ? (
            <div className='rounded-xl border-2 border-primary bg-primary/5 p-3 space-y-1.5 text-sm'>
              <div className='flex items-start justify-between gap-3'>
                <p className='font-medium text-foreground'>
                  Giá in ước tính{quantity > 1 ? ` (${quantity} chiếc)` : ''}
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
            Lấy số gam nhựa và thời gian in trong phần mềm slicer (Bambu Studio,
            Orca…), tính theo nhựa PETG.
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
              aria-label='Link mẫu trên MakerWorld'
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder='https://makerworld.com/vi/models/...'
              className='bg-background'
            />
            <Button type='submit' disabled={loading || !link.trim()}>
              {loading ? (
                <Loader2 className='w-4 h-4 animate-spin' />
              ) : (
                'Tính giá'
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
                    · {quotes.length} file in
                  </span>
                </p>
                <Button
                  variant='outline'
                  size='icon'
                  onClick={reset}
                  title='Tính mẫu khác'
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
                            Shop đề xuất
                          </span>
                          <span className='text-muted-foreground'>
                            Nhiều người in nhất ({formatNumber(q.printCount)}{' '}
                            lượt in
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
                  Chọn 1 profile chuẩn bạn muốn, giá tính theo profile bạn in,
                  KHÔNG PHẢI TẤT CẢ.
                </span>{' '}
                {converted.length > 0 &&
                  `Đã quy đổi ${converted.join(', ')} sang PETG. `}
                Có thể phát sinh chi phí hậu kỳ nếu bạn cần. Phí ship tính
                riêng theo kiện thực tế. Đặt nhiều sản phẩm thì tính theo tổng số nhựa của cả đơn.
              </p>
              <p className='text-sm font-medium text-foreground'>
                Hãy nhắn tin trực tiếp cho shop để nhận báo giá và ưu đãi thêm
                cho mẫu.
              </p>
            </div>
          )}
        </>
      )}

      <PriceSummary />
    </div>
  )
}
