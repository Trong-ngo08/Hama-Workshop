'use client'

import { BrandLogo } from '@/components/brand-logo'
import { useLocale } from '@/components/locale-provider'
import { BUSINESS } from '@/lib/site'
import { Facebook, Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'

export function Footer() {
  const { t } = useLocale()

  return (
    <footer className='bg-card border-t border-border overflow-hidden relative'>
      <div className='absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none' />
      <div className='container mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6 relative z-10'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24'>
          {/* Brand */}
          <div className='space-y-8'>
            <Link
              href='/'
              className='flex items-center gap-2 font-bold text-2xl uppercase tracking-tighter font-mono'
            >
              <BrandLogo />
            </Link>
            <p className='text-sm text-muted-foreground leading-relaxed font-medium'>
              {t.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className='space-y-4'>
            <h3 className='text-xs uppercase tracking-widest font-bold text-foreground'>
              {t.footer.productsHeading}
            </h3>
            <nav className='flex flex-col gap-3'>
              <Link
                href='/products'
                className='text-sm text-muted-foreground hover:text-primary transition-colors'
              >
                {t.footer.collection}
              </Link>
              <Link
                href='/in-theo-yeu-cau'
                className='text-sm text-muted-foreground hover:text-primary transition-colors'
              >
                {t.footer.customOrder}
              </Link>
            </nav>
          </div>

          {/* Brand Links */}
          <div className='space-y-4'>
            <h3 className='text-xs uppercase tracking-widest font-bold text-foreground'>
              {t.footer.brandHeading}
            </h3>
            <nav className='flex flex-col gap-3'>
              <Link
                href='/contact'
                className='text-sm text-muted-foreground hover:text-primary transition-colors'
              >
                {t.footer.contact}
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className='space-y-4'>
            <h3 className='text-xs uppercase tracking-widest font-bold text-foreground'>
              {t.footer.connectHeading}
            </h3>
            <div className='space-y-4'>
              <div className='flex items-start gap-2'>
                <MapPin className='w-4 h-4 mt-0.5 shrink-0 text-muted-foreground' />
                <span className='text-sm text-muted-foreground'>
                  {t.footer.address}
                </span>
              </div>
              <a
                href={`tel:${BUSINESS.phone}`}
                className='flex items-center gap-2 group'
              >
                <Phone className='w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors' />
                <span className='text-sm text-muted-foreground group-hover:text-primary transition-colors'>
                  {BUSINESS.phone}
                </span>
              </a>
              <div className='flex items-center gap-2 group'>
                <Mail className='w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors' />
                <span className='text-sm text-muted-foreground'>
                  {BUSINESS.email}
                </span>
              </div>
              <div className='flex items-center gap-6'>
                <Link
                  href='https://www.facebook.com/in3dhmworkshop'
                  target='_blank'
                  className='text-muted-foreground hover:text-primary transition-colors flex items-start gap-2 group'
                >
                  <Facebook className='w-5 h-5' />
                  <span>{t.footer.facebookLink}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* <CHANGE> Removed policy links section to simplify footer */}
        <div className='mt-12 pt-6 border-t border-border/50 text-center'>
          <p className='text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-bold'>
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}
