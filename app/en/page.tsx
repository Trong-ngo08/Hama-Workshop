import { AnimateIn } from '@/components/animate-in'
import { FacebookOrderButton } from '@/components/facebook-order-button'
import { Footer } from '@/components/footer'
import { ForceLocale } from '@/components/force-locale'
import { Header } from '@/components/header'
import { PrintQuoteCalculator } from '@/components/print-quote-calculator'
import { ProductCard } from '@/components/product-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { withCoverPositions } from '@/lib/cover-position'
import { formatKgLocale } from '@/lib/i18n'
import { applyDiscountSetting } from '@/lib/pricing'
import {
  DEPOSIT,
  GRAM_PRICE_TIERS,
  PRICE_PER_HOUR,
  formatVnd
} from '@/lib/print-quote'
import { getCoverPositions, getDiscountsEnabled } from '@/lib/settings'
import { BUSINESS, MAP_QUERY, MAP_URL, SITE_URL } from '@/lib/site'
import { createClient } from '@/lib/supabase/server'
import { ArrowRight, Box, ExternalLink, MapPin, Printer } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

const EN_URL = `${SITE_URL}/en`

export const metadata: Metadata = {
  title: {
    absolute:
      'Custom 3D Printing in Nha Trang, Vietnam – Instant Price Calculator | HMWorkshop'
  },
  description:
    'Custom 3D printing workshop in Nha Trang, Khanh Hoa, Vietnam. Durable PETG filament on Bambu Lab 3D printers for figurines, gifts, replacement parts, night lamps & decor. Paste a MakerWorld link for an instant quote.',
  keywords: [
    '3D printing Nha Trang',
    'custom 3D printing Nha Trang',
    '3D print service Nha Trang Vietnam',
    '3D printer Nha Trang',
    '3D printing service Vietnam',
    'PETG 3D printing Nha Trang',
    'Bambu Lab 3D printing Vietnam',
    'HMWorkshop Nha Trang',
    'custom gifts 3D print Nha Trang'
  ],
  alternates: {
    canonical: '/en',
    languages: {
      vi: '/',
      en: '/en',
      ru: '/ru',
      'x-default': '/'
    }
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['vi_VN', 'ru_RU'],
    url: '/en',
    siteName: 'HMWorkshop',
    title: 'Custom 3D Printing in Nha Trang, Vietnam | HMWorkshop',
    description:
      '3D printing studio in Nha Trang: durable PETG filament, Bambu Lab printers, instant MakerWorld price calculator. Local pickup in Nha Trang or nationwide Vietnam delivery.',
    images: [
      {
        url: '/og-3d-print.jpg',
        width: 1200,
        height: 630,
        alt: 'Custom 3D Printing in Nha Trang – HMWorkshop'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom 3D Printing in Nha Trang, Vietnam | HMWorkshop',
    description:
      'Instant 3D print quote from MakerWorld links. Durable PETG filament, workshop in Nha Trang.',
    images: ['/og-3d-print.jpg']
  }
}

const EN_FAQS = [
  {
    q: 'Where is the HMWorkshop 3D printing studio in Nha Trang?',
    a: `Our workshop is located in Phuoc Dong, South Nha Trang, Khanh Hoa (${BUSINESS.addressText}). Message us on Messenger or Zalo (${BUSINESS.phone}) before visiting, or order online for delivery in Nha Trang and nationwide across Vietnam.`
  },
  {
    q: 'How much does custom 3D printing in Nha Trang cost?',
    a: `Price = PETG grams × tier rate + printer time (${formatVnd(PRICE_PER_HOUR)}/h), rounded to 1,000đ. Rates: under 200 g — 1,500đ/g, from 200 g — 1,000đ/g, from 1 kg — 800đ/g, from 5 kg — 600đ/g. Paste any MakerWorld link into the calculator above for an instant price.`
  },
  {
    q: 'What filament and printers do you use?',
    a: 'We print on modern Bambu Lab 3D printers using durable PETG filament — stronger and more heat-resistant than PLA, ideal for Nha Trang’s warm climate, household parts, gifts and decor.'
  },
  {
    q: 'Can I order a custom part, gift or figurine without my own 3D file?',
    a: 'Yes! Browse free 3D models on MakerWorld and paste the link into our calculator, or message us on Messenger / Zalo and we will help you find a model.'
  },
  {
    q: 'How do payment and delivery work in Nha Trang?',
    a: `Orders under 200 g require 100% upfront payment before printing. Larger orders from ${formatKgLocale(DEPOSIT.fromGrams, 'en')} only require a ${DEPOSIT.percent}% deposit. Pick up at our South Nha Trang workshop or request local/nationwide delivery.`
  }
]

const enServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${EN_URL}#service`,
  name: 'Custom 3D Printing in Nha Trang, Vietnam',
  serviceType: 'Custom 3D Printing',
  inLanguage: 'en-US',
  description: `On-demand 3D printing service in Nha Trang, Khanh Hoa, Vietnam on Bambu Lab printers using durable PETG filament. Filament from ${formatVnd(GRAM_PRICE_TIERS[0].price)}/g, printer time ${formatVnd(PRICE_PER_HOUR)}/h.`,
  url: EN_URL,
  provider: { '@id': `${SITE_URL}/#business` },
  areaServed: [
    { '@type': 'City', name: 'Nha Trang' },
    { '@type': 'State', name: 'Khanh Hoa' },
    { '@type': 'Country', name: 'Vietnam' }
  ],
  offers: {
    '@type': 'Offer',
    priceCurrency: 'VND',
    price: GRAM_PRICE_TIERS[0].price,
    description: `PETG 3D printing from ${formatVnd(GRAM_PRICE_TIERS[0].price)}/g with no minimum order`
  }
}

const enFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: 'en-US',
  mainEntity: EN_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a }
  }))
}

export default async function EnglishLandingPage() {
  const supabase = await createClient()

  const [{ data: featuredProducts }, discountsEnabled, coverPositions] =
    await Promise.all([
      supabase
        .from('products')
        .select(
          'id, slug, name, description, price, category, images, is_featured, is_available, sale_price, discount_percentage'
        )
        .eq('is_featured', true)
        .eq('is_visible', true)
        .order('created_at', { ascending: false })
        .limit(6),
      getDiscountsEnabled(),
      getCoverPositions()
    ])

  const featured = withCoverPositions(
    applyDiscountSetting(featuredProducts ?? [], discountsEnabled),
    coverPositions
  )

  return (
    <div className='min-h-screen bg-background'>
      <ForceLocale locale='en' />
      <Header />

      <main>
        {/* Hero + Live Calculator */}
        <section className='relative py-10 md:py-14 overflow-hidden'>
          <div className='absolute inset-0 warm-texture' />
          <div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative space-y-8'>
            <div className='space-y-4'>
              <Badge className='bg-primary/10 text-primary hover:bg-primary/15 border-0 px-3 py-1 text-sm font-semibold'>
                <MapPin className='w-4 h-4 mr-1.5' />
                3D Printing Workshop in Nha Trang, Vietnam
              </Badge>
              <h1 className='text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-foreground text-balance'>
                Custom 3D Printing in Nha Trang{' '}
                <span className='block text-primary'>
                  × Instant Online Price Calculator
                </span>
              </h1>
              <p className='text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl'>
                We print figurines, practical home parts, personalized gifts,
                keychains, night lamps and cosplay props in durable,
                heat-resistant <strong className='text-foreground'>PETG</strong>{' '}
                on <strong className='text-foreground'>Bambu Lab</strong>{' '}
                printers. Local pickup in Nha Trang or shipping anywhere in
                Vietnam.
              </p>
              <div className='flex flex-wrap items-center gap-3 pt-1'>
                <Button asChild size='lg' className='rounded-full'>
                  <Link href='/products'>
                    <Box className='w-4 h-4 mr-2' />
                    Browse products
                    <ArrowRight className='w-4 h-4 ml-2' />
                  </Link>
                </Button>
                <FacebookOrderButton />
                <Button
                  asChild
                  size='lg'
                  variant='outline'
                  className='rounded-full'
                >
                  <a
                    href='https://makerworld.com/en'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    Find a model on MakerWorld
                    <ExternalLink className='w-4 h-4 ml-2' />
                  </a>
                </Button>
              </div>
            </div>

            <PrintQuoteCalculator />

            {/* Key benefits */}
            <div className='grid gap-4 sm:grid-cols-3 pt-2'>
              <div className='rounded-xl border border-border bg-card p-4 space-y-1.5'>
                <h2 className='font-semibold text-foreground flex items-center gap-2'>
                  <Printer className='w-4 h-4 text-primary' />
                  Durable PETG
                </h2>
                <p className='text-sm text-muted-foreground'>
                  Stronger and more heat-resistant than PLA — holds up great in
                  Nha Trang’s tropical weather. Many colors available.
                </p>
              </div>
              <div className='rounded-xl border border-border bg-card p-4 space-y-1.5'>
                <h2 className='font-semibold text-foreground'>
                  Transparent pricing
                </h2>
                <p className='text-sm text-muted-foreground'>
                  Filament from {formatVnd(GRAM_PRICE_TIERS[0].price)}/g,
                  printer time {formatVnd(PRICE_PER_HOUR)}/h. No minimum order
                  value.
                </p>
              </div>
              <div className='rounded-xl border border-border bg-card p-4 space-y-1.5'>
                <h2 className='font-semibold text-foreground'>
                  Local in Nha Trang
                </h2>
                <p className='text-sm text-muted-foreground'>
                  Pick up directly at our South Nha Trang workshop or get fast
                  delivery across the city and Vietnam.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Models */}
        {featured.length > 0 && (
          <section className='py-12 lg:py-16 bg-muted/30'>
            <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
              <AnimateIn className='flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8'>
                <div className='space-y-2'>
                  <h2 className='text-2xl lg:text-3xl font-bold text-foreground'>
                    Ready-made models
                  </h2>
                  <p className='text-muted-foreground max-w-xl'>
                    Popular HMWorkshop prints — colors and sizes can be
                    customized to order.
                  </p>
                </div>
                <Button
                  asChild
                  variant='outline'
                  className='border-primary text-primary hover:bg-primary/10 bg-transparent shrink-0'
                >
                  <Link href='/products'>
                    View all
                    <ArrowRight className='w-4 h-4 ml-2' />
                  </Link>
                </Button>
              </AnimateIn>

              <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 lg:gap-5'>
                {featured.map((product, i) => (
                  <AnimateIn key={product.id} delay={i * 70}>
                    <ProductCard
                      product={product}
                      priority={i < 3}
                      index={i}
                      compact
                    />
                  </AnimateIn>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ + Map */}
        <section className='py-12 lg:py-16'>
          <div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-12'>
            <div className='space-y-4'>
              <h2 className='text-2xl font-bold text-foreground'>
                Frequently Asked Questions
              </h2>
              <div className='space-y-3'>
                {EN_FAQS.map((f) => (
                  <details
                    key={f.q}
                    className='group rounded-xl border border-border bg-card p-4'
                  >
                    <summary className='cursor-pointer font-semibold text-foreground'>
                      {f.q}
                    </summary>
                    <p className='mt-2 text-sm text-muted-foreground'>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>

            <div className='space-y-4'>
              <h2 className='text-2xl font-bold text-foreground'>
                Workshop Location in Nha Trang
              </h2>
              <p className='text-muted-foreground'>
                {BUSINESS.name} — Phuoc Dong, South Nha Trang, Khanh Hoa (
                {BUSINESS.addressText}). Phone / Zalo:{' '}
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className='font-semibold text-foreground hover:text-primary'
                >
                  {BUSINESS.phone}
                </a>
                .{' '}
                <a
                  href={MAP_URL}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='font-semibold text-primary hover:underline'
                >
                  Open directions in Google Maps
                </a>
              </p>
              <iframe
                title='HMWorkshop location map in Nha Trang'
                src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`}
                className='w-full h-72 rounded-xl border border-border'
                loading='lazy'
                referrerPolicy='no-referrer-when-downgrade'
              />
            </div>
          </div>
        </section>
      </main>

      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(enServiceJsonLd) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(enFaqJsonLd) }}
      />

      <Footer />
    </div>
  )
}
