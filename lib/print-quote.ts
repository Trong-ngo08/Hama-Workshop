/**
 * Reference pricing for custom prints. Everything is printed in PETG, so
 * slicer data for other filaments is converted to PETG before pricing.
 */

/**
 * Plastic price per gram, set by the plastic of the whole order: one price
 * applies to every gram. Highest tier first.
 */
export const GRAM_PRICE_TIERS = [
  { fromGrams: 5000, price: 600 },
  { fromGrams: 1000, price: 800 },
  { fromGrams: 200, price: 1000 },
  { fromGrams: 0, price: 1500 }
] as const

/** Plastic price per gram for orders under the first tier (< 200 g). */
export const PRICE_PER_GRAM = 1500
/** Machine time, the same at any order size. */
export const PRICE_PER_HOUR = 8000
/** No minimum order floor; small orders under 200 g use the retail tier instead. */
export const MIN_ORDER = 0

export const PETG_DENSITY = 1.27 // g/cm³

/** Filament densities (g/cm³), used to convert grams of X into grams of PETG. */
const DENSITIES: Record<string, number> = {
  PETG: 1.27,
  PET: 1.27,
  PCTG: 1.23,
  PLA: 1.24,
  TPU: 1.21,
  ABS: 1.04,
  ASA: 1.07,
  PC: 1.2,
  PA: 1.14,
  PVA: 1.23,
  HIPS: 1.04
}

/**
 * Time multipliers from X to PETG. PETG profiles print slower than PLA and
 * faster than TPU; engineering filaments are close enough to treat as equal.
 */
const TIME_FACTORS: Record<string, number> = {
  PLA: 1.15,
  TPU: 0.8
}

/** "PLA Basic", "PETG-HF", "PLA-CF" → "PLA", "PETG", "PLA". */
export function baseMaterial(type: string): string {
  const upper = type.toUpperCase()
  const keys = Object.keys(DENSITIES).sort((a, b) => b.length - a.length)
  return keys.find((k) => upper.startsWith(k)) ?? upper.split(/[\s-]/)[0]
}

export interface FilamentUsage {
  type: string
  grams: number
}

export interface ConvertedFilament extends FilamentUsage {
  base: string
  density: number
  petgGrams: number
}

export function convertToPetg(filaments: FilamentUsage[]): ConvertedFilament[] {
  return filaments.map((f) => {
    const base = baseMaterial(f.type)
    const density = DENSITIES[base] ?? PETG_DENSITY
    return {
      ...f,
      base,
      density,
      petgGrams: (f.grams * PETG_DENSITY) / density
    }
  })
}

/**
 * Time factor for a multi-material print, weighted by how much of each
 * filament the print uses.
 */
export function petgTimeFactor(filaments: FilamentUsage[]): number {
  const total = filaments.reduce((s, f) => s + f.grams, 0)
  if (total <= 0) return 1
  return filaments.reduce(
    (s, f) => s + (TIME_FACTORS[baseMaterial(f.type)] ?? 1) * (f.grams / total),
    0
  )
}

/** Orders from this weight pay a deposit instead of the full price up front. */
export const DEPOSIT = { fromGrams: 1000, percent: 15 } as const

/** Price per gram for an order using this many grams of PETG in total. */
export function gramPrice(grams: number): number {
  return (GRAM_PRICE_TIERS.find((t) => grams >= t.fromGrams) ?? GRAM_PRICE_TIERS[GRAM_PRICE_TIERS.length - 1]).price
}

/** "200 g", "1 kg", "5 kg" — tier thresholds as customers read them. */
export const formatKg = (grams: number) =>
  grams < 1000
    ? `${formatNumber(grams)} g`
    : `${formatNumber(grams / 1000)} kg`

/**
 * Price of an order: plastic at the tier price of the order's total grams,
 * machine time, and accessories (keychain cords, clicker parts…), rounded to
 * the nearest 1.000đ. Shipping is charged separately.
 */
export function quote(grams: number, hours: number, accessories = 0) {
  const pricePerGram = gramPrice(grams)
  const materialCost = grams * pricePerGram
  const timeCost = hours * PRICE_PER_HOUR
  const subtotal = materialCost + timeCost + accessories
  const final = Math.round(subtotal / 1000) * 1000
  const deposit =
    grams >= DEPOSIT.fromGrams ? (final * DEPOSIT.percent) / 100 : 0
  const belowMinimum = MIN_ORDER > 0 && final < MIN_ORDER
  return {
    pricePerGram,
    materialCost,
    timeCost,
    accessories,
    subtotal,
    /** Order total rounded to the nearest 1.000đ; never raised to the minimum. */
    final,
    /** Deposit due up front; 0 when the order is below the deposit tier. */
    deposit,
    belowMinimum,
    /** Fewest copies of this print that reach the minimum order. */
    minQuantity: belowMinimum ? Math.ceil(MIN_ORDER / Math.max(final, 1000)) : 1
  }
}

export const formatVnd = (n: number) =>
  `${Math.round(n).toLocaleString('vi-VN')}đ`

export const formatNumber = (n: number, digits = 1) =>
  n.toLocaleString('vi-VN', { maximumFractionDigits: digits })

export function formatDuration(hours: number): string {
  const totalMinutes = Math.round(hours * 60)
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  if (h === 0) return `${m} phút`
  return m === 0 ? `${h} giờ` : `${h} giờ ${m} phút`
}

/** "1.000đ/g dưới 1 kg, 800đ/g từ 1 kg, …, 500đ/g từ 10 kg" */
export const GRAM_PRICE_TEXT = [...GRAM_PRICE_TIERS]
  .reverse()
  .map(
    (t, i, all) =>
      `${formatVnd(t.price)}/g ${t.fromGrams === 0 ? `dưới ${formatKg(all[1].fromGrams)}` : `từ ${formatKg(t.fromGrams)}`}`
  )
  .join(', ')
