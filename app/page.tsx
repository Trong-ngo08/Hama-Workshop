import { AnimateIn } from '@/components/animate-in'
import { FacebookOrderButton } from '@/components/facebook-order-button'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { HeroTikTok } from '@/components/hero-tiktok'
import { PrintQuoteCalculator } from '@/components/print-quote-calculator'
import { tiktokVideoId } from '@/lib/hero-content'
import { ProductCard } from '@/components/product-card'
import { Button } from '@/components/ui/button'
import { getDictionary } from '@/lib/i18n'
import { getServerLocale } from '@/lib/i18n-server'
import { applyDiscountSetting } from '@/lib/pricing'
import { withCoverPositions } from '@/lib/cover-position'
import {
  getCoverPositions,
  getDiscountsEnabled,
  getHeroContent
} from '@/lib/settings'
import { createClient } from '@/lib/supabase/server'
import { ArrowRight, Box, MapPin } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
    languages: {
      vi: '/',
      en: '/en',
      ru: '/ru',
      'x-default': '/'
    }
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    alternateLocale: ['en_US', 'ru_RU'],
    url: '/',
    siteName: 'HMWorkshop',
    title: 'In 3D Nha Trang, Khánh Hòa theo yêu cầu | HMWorkshop',
    description:
      'Xưởng in 3D theo yêu cầu tại Nha Trang, Khánh Hòa – mô hình, quà tặng, decor in nhựa PETG.',
    images: [{ url: '/hero-image.jpg', width: 2048, height: 1153 }]
  }
}

export default async function HomePage() {
  const [supabase, locale] = await Promise.all([
    createClient(),
    getServerLocale()
  ])
  const t = getDictionary(locale)

  const [
    { data: featuredProducts },
    discountsEnabled,
    hero,
    coverPositions
  ] = await Promise.all([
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
    getHeroContent(),
    getCoverPositions()
  ])

  const featured = withCoverPositions(
    applyDiscountSetting(featuredProducts ?? [], discountsEnabled),
    coverPositions
  )
  const videoId = tiktokVideoId(hero.videoUrl)
  const heroTitleLine1 = locale !== 'vi' ? t.home.heroTitleLine1 : hero.titleLine1
  const heroTitleLine2 = locale !== 'vi' ? t.home.heroTitleLine2 : hero.titleLine2
  const heroDescription = locale !== 'vi' ? t.home.heroDescription : hero.description
  const heroPrimaryCta = locale !== 'vi' ? t.home.heroPrimaryCta : hero.primaryCta

  return (
    <div className='min-h-screen'>
      <Header />

      <main>
        {/* ── Hero ─────────────────────────────────────────── */}
        <section className='relative py-8 md:py-10 desk:py-6 overflow-hidden'>
          <div className='absolute inset-0 warm-texture' />
          {/* Decorative spinning ring */}
          <div className='absolute -top-32 -right-32 w-96 h-96 rounded-full border border-primary/10 animate-spin-slow pointer-events-none' />
          <div
            className='absolute -bottom-48 -left-48 w-[32rem] h-[32rem] rounded-full border border-accent/10 animate-spin-slow pointer-events-none'
            style={{ animationDirection: 'reverse' }}
          />

          <div className='container mx-auto px-4 sm:px-6 lg:px-8 relative'>
            <div
              className={`grid gap-10 md:gap-8 desk:gap-16 ${videoId ? 'md:grid-cols-[auto_minmax(0,1fr)] md:items-center desk:grid-cols-[minmax(0,1fr)_auto] desk:items-stretch' : ''}`}
            >
              {/* Left – Text + quote calculator, centred against the clip on
                  desktop. Below that the wrapper dissolves (contents): phones
                  stack text, clip, calculator; portrait tablets put the text
                  on top and the clip beside the calculator. */}
              <div className='contents desk:flex desk:flex-col desk:justify-center desk:gap-12'>
                <div className={`order-1 space-y-6 desk:space-y-8 ${videoId ? 'md:col-span-2' : ''}`}>
                  <p className='animate-fade-in-up inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary'>
                    <MapPin className='w-4 h-4' />
                    {t.home.locationBadge}
                  </p>
                  <h1 className='animate-fade-in-up delay-150 text-4xl md:text-5xl 2xl:text-6xl font-bold leading-tight text-foreground text-balance'>
                    {heroTitleLine1}{' '}
                    <span className='block text-primary'>{heroTitleLine2}</span>
                  </h1>

                  <p className='animate-fade-in-up delay-300 text-lg xl:text-xl text-muted-foreground leading-relaxed max-w-2xl'>
                    {heroDescription}
                  </p>

                  <div className='animate-fade-in-up delay-400'>
                    <Button
                      asChild
                      size='lg'
                      className='bg-primary hover:bg-primary/90 text-primary-foreground group'
                    >
                      <Link href='/products'>
                        <Box className='w-4 h-4 mr-2' />
                        {heroPrimaryCta}
                        <ArrowRight className='w-4 h-4 ml-2 transition-transform group-hover:translate-x-1' />
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className='order-3 animate-fade-in-up delay-500 max-w-2xl space-y-4'>
                  <PrintQuoteCalculator />
                  <FacebookOrderButton />
                </div>
              </div>

              {/* Right – vertical TikTok clip, as tall as the screen allows on desktop */}
              {videoId && (
                <div className='order-2 animate-fade-in-scale delay-300 relative w-full max-w-sm mx-auto md:mx-0 md:w-[17rem] desk:max-w-none desk:w-auto'>
                  <div className='aspect-[9/16] w-full desk:w-auto desk:h-[calc(100svh-8rem)] desk:min-h-[32rem] rounded-2xl overflow-hidden tech-shadow bg-black'>
                    <HeroTikTok videoId={videoId} videoUrl={hero.videoUrl} />
                  </div>
                  {/* Floating accent dot */}
                  <div className='absolute -top-4 -right-4 w-8 h-8 rounded-full bg-accent/20 border border-accent/40 animate-pulse-dot' />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── Featured Products ─────────────────────────────── */}
        <section className='pt-12 lg:pt-16 pb-16 lg:pb-20 bg-muted/30'>
          <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
            <AnimateIn className='flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-8'>
              <div className='space-y-3'>
                <h2 className='text-3xl lg:text-4xl font-bold text-foreground'>
                  {t.home.featuredHeading}
                </h2>
                <p className='text-muted-foreground max-w-xl'>
                  {t.home.featuredDesc}
                </p>
              </div>
              <Button
                asChild
                variant='outline'
                className='border-primary text-primary hover:bg-primary/10 bg-transparent shrink-0 group'
              >
                <Link href='/products'>
                  {t.home.viewAll}
                  <ArrowRight className='w-4 h-4 ml-2 transition-transform group-hover:translate-x-1' />
                </Link>
              </Button>
            </AnimateIn>

            <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 lg:gap-5'>
              {featured.map((product, i) => (
                <AnimateIn key={product.id} delay={i * 80}>
                  <ProductCard product={product} priority={i < 3} index={i} compact />
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── Marquee banner ───────────────────────────────── */}
        <div className='border-y border-primary/20 bg-foreground dark:bg-[#2e2620] overflow-hidden py-4'>
          <div className='animate-marquee'>
            {[...t.home.marquee, ...t.home.marquee].map((item, i) => (
              <span key={i} className='inline-flex items-center gap-6 px-6'>
                <span className='text-primary-foreground/90 dark:text-foreground/75 text-xs font-bold tracking-[0.25em] uppercase whitespace-nowrap'>
                  {item}
                </span>
                <span className='text-primary text-lg'>×</span>
              </span>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
