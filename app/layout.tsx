import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Be_Vietnam_Pro, Manrope, Space_Mono } from 'next/font/google'
import type React from 'react'
import { FloatingContact } from '@/components/floating-contact'
import { LocaleProvider } from '@/components/locale-provider'
import { SiteThemeProvider } from '@/components/site-theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { getServerLocale } from '@/lib/i18n-server'
import { SITE_URL, localBusinessJsonLd, websiteJsonLd } from '@/lib/site'
import './globals.css'

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-be-vietnam',
  weight: ['400', '500', '600', '700']
})

const manropeCyrillic = Manrope({
  subsets: ['cyrillic'],
  variable: '--font-cyrillic',
  weight: ['400', '500', '600', '700']
})

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono'
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'In 3D Nha Trang, Khánh Hòa theo yêu cầu | HMWorkshop',
    template: '%s | HMWorkshop In 3D Nha Trang'
  },
  description:
    'Xưởng in 3D theo yêu cầu tại Nha Trang, Khánh Hòa: mô hình, quà tặng, móc khóa, đèn ngủ, decor in nhựa PETG. Dán link MakerWorld xem giá ngay, giao hàng toàn quốc.',
  keywords: [
    'in 3d',
    'in 3d theo yêu cầu',
    'in 3d nha trang',
    'in 3d khánh hòa',
    'dịch vụ in 3d nha trang',
    'xưởng in 3d nha trang',
    'in mô hình 3d nha trang',
    'cá nhân hóa',
    'quà tặng cá nhân hóa',
    'đèn ngủ in 3d',
    'decor in 3d',
    'sản phẩm in 3d'
  ],
  authors: [{ name: 'HMWorkshop' }],
  creator: 'HMWorkshop',
  publisher: 'HMWorkshop',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },

  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    alternateLocale: ['en_US', 'ru_RU'],
    siteName: 'HMWorkshop',
    title: 'In 3D Nha Trang, Khánh Hòa theo yêu cầu | HMWorkshop',
    description:
      'Xưởng in 3D theo yêu cầu tại Nha Trang, Khánh Hòa – mô hình, quà tặng, decor in nhựa PETG.',
    images: [
      {
        url: '/og-3d-print.jpg',
        width: 1200,
        height: 630,
        alt: 'Xưởng in 3D theo yêu cầu tại Nha Trang – HMWorkshop'
      }
    ]
  },

  twitter: {
    card: 'summary_large_image',
    title: 'In 3D Nha Trang, Khánh Hòa theo yêu cầu | HMWorkshop',
    description:
      'Xưởng in 3D theo yêu cầu tại Nha Trang, Khánh Hòa. Không rập khuôn, không đại trà.',
    images: ['/og-3d-print.jpg']
  },

  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico'
  }
}

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = await getServerLocale()

  return (
    <html
      lang={locale}
      className={`${beVietnamPro.variable} ${manropeCyrillic.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <body className='font-sans antialiased'>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd)
          }}
        />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <SiteThemeProvider>
          <LocaleProvider initialLocale={locale}>
            {children}
            <FloatingContact />
            <Toaster position='top-center' richColors />
          </LocaleProvider>
        </SiteThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
