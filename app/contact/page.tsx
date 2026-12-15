import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { getDictionary } from '@/lib/i18n'
import { getServerLocale } from '@/lib/i18n-server'
import { Clock, Heart, Mail, MapPin, Phone } from 'lucide-react'
import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Liên hệ',
  description:
    'Liên hệ HMWorkshop, xưởng in 3D theo yêu cầu tại Phước Đồng, Nam Nha Trang, Khánh Hòa. Điện thoại/Zalo 0984702938.',
  alternates: { canonical: '/contact' }
}

export default async function ContactPage() {
  const locale = await getServerLocale()
  const c = getDictionary(locale).contact

  return (
    <div className='min-h-screen relative overflow-hidden bg-background'>
      <Header />

      <main className='py-8 relative z-10'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Page Header */}
          <div className='text-center space-y-4 mb-12'>
            <Badge className='bg-primary text-primary-foreground'>
              <Heart className='w-3 h-3 mr-1' />
              {c.badge}
            </Badge>
            <h1 className='text-3xl lg:text-4xl font-bold'>{c.title}</h1>
            <p className='text-lg text-muted-foreground max-w-2xl mx-auto text-pretty'>
              {c.subtitle}
            </p>
          </div>

          {/* Contact Information */}
          <div className='max-w-4xl mx-auto'>
            {/* Contact Information */}
            <div className='space-y-6'>
              <div className='space-y-4 text-center'>
                <h2 className='text-2xl font-bold'>{c.infoTitle}</h2>
                <p className='text-muted-foreground'>{c.infoSubtitle}</p>
              </div>

              <div className='grid md:grid-cols-2 gap-6'>
                {/* Quick Contact Actions */}
                <Card className='border-0 cute-shadow bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5'>
                  <CardContent className='p-6'>
                    <div className='space-y-4'>
                      <h3 className='font-semibold'>{c.quickTitle}</h3>
                      <p className='text-sm text-muted-foreground'>
                        {c.quickDesc}
                      </p>
                      <div className='grid grid-cols-2 gap-3'>
                        <Button
                          size='sm'
                          className='bg-primary hover:bg-primary/90 text-primary-foreground rounded-full'
                          asChild
                        >
                          <Link href='tel:0984702938'>
                            <Phone className='w-4 h-4 mr-2' />
                            {c.callNow}
                          </Link>
                        </Button>
                        <Button
                          variant='outline'
                          size='sm'
                          className='rounded-full bg-transparent'
                          asChild
                        >
                          <Link
                            href='https://www.facebook.com/in3dhmworkshop'
                            target='_blank'
                          >
                            <Image
                              src='/facebook.png'
                              alt='Facebook'
                              width={16}
                              height={16}
                              className='w-4 h-4 mr-2'
                            />
                            Facebook
                          </Link>
                        </Button>
                        <Button
                          variant='outline'
                          size='sm'
                          className='rounded-full bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100 dark:bg-blue-950 dark:border-blue-800 dark:text-blue-300 dark:hover:bg-blue-900'
                          asChild
                        >
                          <Link
                            href='https://zalo.me/0984702938'
                            target='_blank'
                            rel='noopener noreferrer'
                          >
                            <Image
                              src='/zalo.png'
                              alt='Zalo'
                              width={16}
                              height={16}
                              className='w-4 h-4 mr-2'
                            />
                            Zalo
                          </Link>
                        </Button>
                        <Button
                          variant='outline'
                          size='sm'
                          className='rounded-full bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100 dark:bg-blue-950 dark:border-blue-800 dark:text-blue-300 dark:hover:bg-blue-900'
                          asChild
                        >
                          <Link
                            target='_blank'
                            href='https://www.tiktok.com/@hmworkshop_official'
                          >
                            <Image
                              src='/tiktok.png'
                              alt='TikTok'
                              width={16}
                              height={16}
                              className='w-4 h-4 mr-2'
                            />
                            TikTok
                          </Link>
                        </Button>
                      </div>

                      <div className='text-center'>
                        <p className='text-sm text-muted-foreground'>
                          {c.quickFootnote}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Details */}
                <Card className='border-0 cute-shadow'>
                  <CardContent className='p-6 space-y-6'>
                    <div className='flex items-start gap-4'>
                      <div className='w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0'>
                        <MapPin className='w-6 h-6 text-primary' />
                      </div>
                      <div className='space-y-1'>
                        <h3 className='font-semibold'>{c.addressLabel}</h3>
                        <p className='text-muted-foreground'>
                          {c.addressValue}
                        </p>
                      </div>
                    </div>

                    <div className='flex items-start gap-4'>
                      <div className='w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0'>
                        <Phone className='w-6 h-6 text-secondary' />
                      </div>
                      <div className='space-y-1'>
                        <h3 className='font-semibold'>{c.phoneLabel}</h3>
                        <p className='text-muted-foreground'>0984702938</p>
                      </div>
                    </div>

                    <div className='flex items-start gap-4'>
                      <div className='w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0'>
                        <Mail className='w-6 h-6 text-accent' />
                      </div>
                      <div className='space-y-1'>
                        <h3 className='font-semibold'>{c.emailLabel}</h3>
                        <p className='text-muted-foreground'>
                          ductn19970411@gmail.com
                        </p>
                      </div>
                    </div>

                    <div className='flex items-start gap-4'>
                      <div className='w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0'>
                        <Clock className='w-6 h-6 text-primary' />
                      </div>
                      <div className='space-y-1'>
                        <h3 className='font-semibold'>{c.hoursLabel}</h3>
                        <div className='text-muted-foreground space-y-1'>
                          <p>{c.hoursWeekday}</p>
                          <p>{c.hoursWeekend}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <section className='py-16'>
            <div className='text-center space-y-4 mb-12'>
              <h2 className='text-2xl lg:text-3xl font-bold'>{c.faqTitle}</h2>
              <p className='text-muted-foreground'>{c.faqSubtitle}</p>
            </div>

            <div className='grid md:grid-cols-2 gap-6 max-w-4xl mx-auto'>
              {c.faqs.map((faq) => (
                <Card key={faq.q} className='border-0 cute-shadow'>
                  <CardContent className='p-6 space-y-3'>
                    <h3 className='font-semibold'>{faq.q}</h3>
                    <p className='text-sm text-muted-foreground'>{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
