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

const RU_URL = `${SITE_URL}/ru`

export const metadata: Metadata = {
  title: {
    absolute: '3D-печать на заказ в Нячанге, Вьетнам – Калькулятор цен | HMWorkshop'
  },
  description:
    'Мастерская 3D-печати на заказ в Нячанге (Кханьхоа, Вьетнам). Печать фигурок, деталей, подарков, ночников и декора из прочного пластика PETG на принтерах Bambu Lab. Вставьте ссылку с MakerWorld и узнайте цену сразу.',
  keywords: [
    '3D печать Нячанг',
    '3д печать в Нячанге',
    '3D печать на заказ Нячанг',
    '3D принтер Нячанг',
    '3D печать Вьетнам',
    'печать на 3D принтере Нячанг',
    'заказать 3D печать Нячанг',
    '3D печать PETG Нячанг',
    'HMWorkshop Nha Trang',
    'мастерская 3D печати Нячанг'
  ],
  alternates: {
    canonical: '/ru',
    languages: {
      vi: '/',
      en: '/en',
      ru: '/ru',
      'x-default': '/'
    }
  },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    alternateLocale: ['vi_VN', 'en_US'],
    url: '/ru',
    siteName: 'HMWorkshop',
    title: '3D-печать на заказ в Нячанге, Вьетнам | HMWorkshop',
    description:
      'Мастерская 3D-печати в Нячанге: прочный пластик PETG, принтеры Bambu Lab, онлайн-калькулятор по ссылке MakerWorld. Самовывоз в Нячанге и доставка по Вьетнаму.',
    images: [
      {
        url: '/og-3d-print.jpg',
        width: 1200,
        height: 630,
        alt: '3D-печать на заказ в Нячанге – HMWorkshop'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: '3D-печать на заказ в Нячанге, Вьетнам | HMWorkshop',
    description:
      'Онлайн-калькулятор 3D-печати по ссылке MakerWorld. Пластик PETG, мастерская в Нячанге.',
    images: ['/og-3d-print.jpg']
  }
}

const RU_FAQS = [
  {
    q: 'Где находится мастерская 3D-печати HMWorkshop в Нячанге?',
    a: `Мастерская находится в районе Фыокдонг, Южный Нячанг, Кханьхоа (${BUSINESS.addressText}). Напишите нам в Messenger или Zalo (${BUSINESS.phone}) перед визитом, или оформите заказ онлайн с доставкой по Нячангу и всему Вьетнаму.`
  },
  {
    q: 'Сколько стоит 3D-печать в Нячанге?',
    a: `Цена = вес пластика PETG × тариф + время работы принтера (${formatVnd(PRICE_PER_HOUR)}/ч), с округлением до 1.000đ. Тарифы: до 200 г — 1.500đ/г, от 200 г — 1.000đ/г, от 1 кг — 800đ/г, от 5 кг — 600đ/г. Вставьте ссылку с MakerWorld в калькулятор выше — цена появится мгновенно.`
  },
  {
    q: 'Каким пластиком вы печатаете и на каких принтерах?',
    a: 'Мы печатаем на современных 3D-принтерах Bambu Lab прочным пластиком PETG — он прочнее и термостойче PLA, отлично подходит для жаркого климата Нячанга, бытовых деталей, подарков и декора.'
  },
  {
    q: 'Можно ли напечатать деталь, подарок или фигурку, если нет своего 3D-файла?',
    a: 'Да! Выберите бесплатную 3D-модель на MakerWorld и вставьте ссылку в калькулятор, либо напишите нам в Messenger / Zalo — поможем подобрать модель.'
  },
  {
    q: 'Как происходит оплата и доставка в Нячанге?',
    a: `Для заказов до 200 г требуется 100% предоплата перед печатью. Для крупных заказов от ${formatKgLocale(DEPOSIT.fromGrams, 'ru')} достаточно предоплаты ${DEPOSIT.percent}%. В Нячанге можно забрать в мастерской или заказать доставку, по Вьетнаму отправляем почтой/курьером.`
  }
]

const ruServiceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${RU_URL}#service`,
  name: '3D-печать на заказ в Нячанге, Вьетнам',
  serviceType: '3D-печать на заказ',
  inLanguage: 'ru-RU',
  description: `Услуги 3D-печати в Нячанге (Кханьхоа, Вьетнам) на принтерах Bambu Lab из пластика PETG. Пластик от ${formatVnd(GRAM_PRICE_TIERS[0].price)}/г, время принтера ${formatVnd(PRICE_PER_HOUR)}/ч.`,
  url: RU_URL,
  provider: { '@id': `${SITE_URL}/#business` },
  areaServed: [
    { '@type': 'City', name: 'Nha Trang' },
    { '@type': 'City', name: 'Нячанг' },
    { '@type': 'State', name: 'Khánh Hòa' },
    { '@type': 'Country', name: 'Vietnam' }
  ],
  offers: {
    '@type': 'Offer',
    priceCurrency: 'VND',
    price: GRAM_PRICE_TIERS[0].price,
    description: `3D-печать PETG от ${formatVnd(GRAM_PRICE_TIERS[0].price)}/г без минимальной суммы заказа`
  }
}

const ruFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: 'ru-RU',
  mainEntity: RU_FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a }
  }))
}

export default async function RussianLandingPage() {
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
      <ForceLocale locale='ru' />
      <Header />

      <main>
        {/* Hero + Live Calculator */}
        <section className='relative py-10 md:py-14 overflow-hidden'>
          <div className='absolute inset-0 warm-texture' />
          <div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative space-y-8'>
            <div className='space-y-4'>
              <Badge className='bg-primary/10 text-primary hover:bg-primary/15 border-0 px-3 py-1 text-sm font-semibold'>
                <MapPin className='w-4 h-4 mr-1.5' />
                Мастерская 3D-печати в Нячанге, Вьетнам
              </Badge>
              <h1 className='text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-foreground text-balance'>
                3D-печать на заказ в Нячанге{' '}
                <span className='block text-primary'>
                  × Быстрый онлайн-расчёт цены
                </span>
              </h1>
              <p className='text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl'>
                Печатаем фигурки, полезные детали для дома, подарки, брелоки,
                ночники и косплей-реквизит из прочного термостойкого пластика{' '}
                <strong className='text-foreground'>PETG</strong> на принтерах{' '}
                <strong className='text-foreground'>Bambu Lab</strong>.
                Самовывоз в Нячанге и доставка по всему Вьетнаму.
              </p>
              <div className='flex flex-wrap items-center gap-3 pt-1'>
                <Button asChild size='lg' className='rounded-full'>
                  <Link href='/products'>
                    <Box className='w-4 h-4 mr-2' />
                    Смотреть каталог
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
                    Найти модель на MakerWorld
                    <ExternalLink className='w-4 h-4 ml-2' />
                  </a>
                </Button>
              </div>
            </div>

            <PrintQuoteCalculator />

            {/* Key benefits for Nha Trang Russian expats/tourists */}
            <div className='grid gap-4 sm:grid-cols-3 pt-2'>
              <div className='rounded-xl border border-border bg-card p-4 space-y-1.5'>
                <h2 className='font-semibold text-foreground flex items-center gap-2'>
                  <Printer className='w-4 h-4 text-primary' />
                  Пластик PETG
                </h2>
                <p className='text-sm text-muted-foreground'>
                  Прочнее и термостойче PLA — не деформируется на жаре в
                  Нячанге. Много цветов в наличии.
                </p>
              </div>
              <div className='rounded-xl border border-border bg-card p-4 space-y-1.5'>
                <h2 className='font-semibold text-foreground'>
                  Прозрачные тарифы
                </h2>
                <p className='text-sm text-muted-foreground'>
                  Пластик от {formatVnd(GRAM_PRICE_TIERS[0].price)}/г, принтер{' '}
                  {formatVnd(PRICE_PER_HOUR)}/ч. Без минимальной суммы заказа.
                </p>
              </div>
              <div className='rounded-xl border border-border bg-card p-4 space-y-1.5'>
                <h2 className='font-semibold text-foreground'>
                  Удобно в Нячанге
                </h2>
                <p className='text-sm text-muted-foreground'>
                  Забирайте в мастерской в Южном Нячанге или заказывайте
                  доставку по городу и Вьетнаму.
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
                    Готовые модели
                  </h2>
                  <p className='text-muted-foreground max-w-xl'>
                    Популярные изделия HMWorkshop — можно выбрать цвет и размер
                    под заказ.
                  </p>
                </div>
                <Button
                  asChild
                  variant='outline'
                  className='border-primary text-primary hover:bg-primary/10 bg-transparent shrink-0'
                >
                  <Link href='/products'>
                    Смотреть все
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
                Частые вопросы о 3D-печати в Нячанге
              </h2>
              <div className='space-y-3'>
                {RU_FAQS.map((f) => (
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
                Адрес мастерской в Нячанге
              </h2>
              <p className='text-muted-foreground'>
                {BUSINESS.name} — Фыокдонг, Южный Нячанг, Кханьхоа (
                {BUSINESS.addressText}). Телефон / Zalo:{' '}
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
                  Открыть маршрут в Google Maps
                </a>
              </p>
              <iframe
                title='Карта мастерской HMWorkshop в Нячанге'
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ruServiceJsonLd) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ruFaqJsonLd) }}
      />

      <Footer />
    </div>
  )
}
