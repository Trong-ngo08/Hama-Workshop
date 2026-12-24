import { FacebookOrderButton } from '@/components/facebook-order-button'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { PrintQuoteCalculator } from '@/components/print-quote-calculator'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatKgLocale, getDictionary, type Locale } from '@/lib/i18n'
import { getServerLocale } from '@/lib/i18n-server'
import {
  formatKg,
  formatVnd,
  PRICE_PER_GRAM,
  PRICE_PER_HOUR,
  GRAM_PRICE_TIERS,
  GRAM_PRICE_TEXT,
  DEPOSIT
} from '@/lib/print-quote'
import {
  BUSINESS,
  KHANH_HOA_AREAS,
  MAP_QUERY,
  MAP_URL,
  SITE_URL
} from '@/lib/site'
import { ExternalLink, Printer, Star } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    absolute: 'In 3D Nha Trang, Khánh Hòa theo yêu cầu – Bảng giá | HMWorkshop'
  },
  description: `Dịch vụ in 3D theo yêu cầu tại Nha Trang, Khánh Hòa bằng nhựa PETG. Giá nhựa từ ${formatVnd(GRAM_PRICE_TIERS[0].price)}/gam, giờ máy ${formatVnd(PRICE_PER_HOUR)}/giờ, dán link MakerWorld xem giá ngay, giao toàn quốc.`,
  alternates: {
    canonical: '/in-theo-yeu-cau',
    languages: {
      vi: '/in-theo-yeu-cau',
      en: '/en',
      ru: '/ru',
      'x-default': '/in-theo-yeu-cau'
    }
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    alternateLocale: ['en_US', 'ru_RU'],
    url: '/in-theo-yeu-cau',
    siteName: 'HMWorkshop',
    title: 'In 3D Nha Trang, Khánh Hòa theo yêu cầu – Bảng giá | HMWorkshop',
    description:
      'Dán link mẫu MakerWorld để xem giá in 3D ngay. Nhựa PETG, xưởng tại Nha Trang, Khánh Hòa, giao toàn quốc.',
    images: [{ url: '/og-3d-print.jpg', width: 1200, height: 630 }]
  }
}

const FAQS = [
  {
    q: 'Xưởng in 3D của HMWorkshop ở đâu tại Nha Trang?',
    a: `Xưởng ở ${BUSINESS.addressText}. Bạn có thể nhắn tin hoặc gọi ${BUSINESS.phone} (có Zalo) trước khi ghé, hoặc đặt online và nhận hàng tận nơi.`
  },
  {
    q: 'Giá in 3D theo yêu cầu được tính thế nào?',
    a: `Giá = số gam nhựa × giá nhựa + số giờ in × ${formatVnd(PRICE_PER_HOUR)} + phụ kiện (nếu có), làm tròn đến 1.000đ. Giá nhựa tính theo tổng số nhựa của cả đơn: ${GRAM_PRICE_TEXT}. Dán link mẫu MakerWorld vào bảng tính giá ở trên là thấy giá ngay. Không yêu cầu giá trị đơn tối thiểu. Đơn từ ${formatKg(DEPOSIT.fromGrams)} nhựa chỉ cần cọc ${DEPOSIT.percent}%. Phí ship tính riêng.`
  },
  {
    q: 'Ở Cam Ranh, Ninh Hòa hay nơi khác trong Khánh Hòa có đặt in 3D được không?',
    a: `Được. Shop nhận đơn in 3D khắp Khánh Hòa (${KHANH_HOA_AREAS.join(', ')}…) và giao hàng toàn quốc. Bạn dán link mẫu để xem giá rồi nhắn tin cho shop, sản phẩm in xong sẽ được gửi tận nơi.`
  },
  {
    q: 'Shop in bằng nhựa gì?',
    a: 'Shop in bằng nhựa PETG: bền, dẻo dai, chịu nhiệt tốt hơn PLA, phù hợp cả đồ trang trí lẫn đồ dùng hằng ngày. Có nhiều màu để bạn chọn.'
  },
  {
    q: 'Tôi chưa có file 3D thì có in được không?',
    a: 'Được. Bạn tìm mẫu có sẵn trên MakerWorld (miễn phí) rồi gửi link cho shop. Nếu bạn có ý tưởng riêng hoặc ảnh mẫu, hãy nhắn tin để shop tư vấn.'
  },
  {
    q: 'Mẫu có nhiều profile (file in) thì chọn cái nào?',
    a: 'Chọn 1 profile bạn muốn in, giá tính theo profile đó chứ không cộng tất cả. Nếu chưa biết chọn, hãy lấy profile có nhãn "Shop đề xuất" – profile được nhiều người in và đánh giá tốt nhất.'
  },
  {
    q: 'Bao lâu thì nhận được hàng?',
    a: 'Thời gian in của từng mẫu hiện ngay trong bảng tính giá. Khi nhận đơn, shop sẽ báo ngày hoàn thiện cụ thể. Khách ở Nha Trang có thể nhận tại xưởng, khách tỉnh khác shop gửi giao hàng toàn quốc.'
  },
  {
    q: 'Thanh toán như thế nào?',
    a: `Với đơn in theo yêu cầu, bạn thanh toán trước toàn bộ chi phí, shop bắt đầu in ngay sau khi xác nhận. Đơn từ ${formatKg(DEPOSIT.fromGrams)} nhựa chỉ cần cọc trước ${DEPOSIT.percent}%.`
  }
]

const RU_FAQS = [
  {
    q: 'Где находится мастерская 3D-печати HMWorkshop в Нячанге?',
    a: `Мастерская находится в районе Фыокдонг, Южный Нячанг, Кханьхоа (${BUSINESS.addressText}). Напишите или позвоните по номеру ${BUSINESS.phone} (есть Zalo) перед визитом, или оформите заказ онлайн с доставкой.`
  },
  {
    q: 'Как рассчитывается стоимость 3D-печати на заказ?',
    a: `Цена = вес пластика PETG × тариф + время печати × ${formatVnd(PRICE_PER_HOUR)} + фурнитура (если нужна), с округлением до 1.000đ. Тариф зависит от общего веса заказа. Вставьте ссылку с MakerWorld в калькулятор выше — цена появится сразу. Без минимальной суммы заказа. Для заказов от ${formatKgLocale(DEPOSIT.fromGrams, 'ru')} пластика предоплата всего ${DEPOSIT.percent}%. Доставка оплачивается отдельно.`
  },
  {
    q: 'Можно ли заказать 3D-печать из Камрани, Ниньхоа или других районов Кханьхоа?',
    a: `Да! Мы принимаем заказы по всей провинции Кханьхоа (${KHANH_HOA_AREAS.join(', ')}…) и доставляем по всему Вьетнаму. Узнайте цену по ссылке и напишите нам — готовое изделие отправим доставкой.`
  },
  {
    q: 'Каким пластиком вы печатаете?',
    a: 'Мы печатаем пластиком PETG: он прочный, гибкий и более термостойкий, чем PLA — подходит как для декора, так и для повседневных вещей. В наличии много цветов.'
  },
  {
    q: 'Можно ли заказать печать, если у меня нет 3D-файла?',
    a: 'Да. Вы можете выбрать бесплатную готовую модель на MakerWorld и прислать нам ссылку. Если у вас своя идея или фото-пример — напишите нам, мы подскажем решение.'
  },
  {
    q: 'У модели несколько профилей (файлов печати) — какой выбрать?',
    a: 'Выберите 1 профиль, который хотите напечатать — цена считается только за него, а не за все сразу. Если не знаете, какой выбрать, берите профиль с меткой «Рекомендуем» (самый популярный).'
  },
  {
    q: 'Сколько времени занимает выполнение и доставка?',
    a: 'Время печати каждой модели указано в калькуляторе. После подтверждения заказа мы сообщим точную дату готовности. В Нячанге можно забрать в мастерской, в другие города отправляем доставкой.'
  },
  {
    q: 'Как происходит оплата?',
    a: `Для заказов на печать требуется полная предоплата — после подтверждения сразу запускаем печать. Для заказов от ${formatKgLocale(DEPOSIT.fromGrams, 'ru')} пластика достаточно предоплаты ${DEPOSIT.percent}%.`
  }
]

const EN_FAQS = [
  {
    q: 'Where is the HMWorkshop 3D printing studio in Nha Trang?',
    a: `Our workshop is in Phuoc Dong, South Nha Trang, Khanh Hoa (${BUSINESS.addressText}). Message or call ${BUSINESS.phone} (Zalo available) before visiting, or order online for delivery.`
  },
  {
    q: 'How is custom 3D printing priced?',
    a: `Price = PETG grams × tier rate + print hours × ${formatVnd(PRICE_PER_HOUR)} + accessories (if any), rounded to 1,000đ. Paste a MakerWorld link into the calculator above for an instant quote. No minimum order value. Orders from ${formatKgLocale(DEPOSIT.fromGrams, 'en')} only require a ${DEPOSIT.percent}% deposit. Shipping is separate.`
  },
  {
    q: 'Do you deliver outside Nha Trang (Cam Ranh, Ninh Hoa, nationwide)?',
    a: `Yes! We serve all of Khanh Hoa (${KHANH_HOA_AREAS.join(', ')}…) and ship nationwide across Vietnam.`
  },
  {
    q: 'What filament do you print with?',
    a: 'We print with PETG filament: stronger, more flexible, and more heat-resistant than PLA — great for Nha Trang heat, decor, and everyday parts. Multiple colors available.'
  },
  {
    q: 'Can I order a print if I do not have a 3D file?',
    a: 'Yes! Browse free models on MakerWorld and send us the link, or message us with your idea/reference photo for advice.'
  },
  {
    q: 'A model has multiple print profiles — which one should I choose?',
    a: 'Pick 1 profile you want printed — pricing is for that profile only, not all combined. If unsure, choose the "Recommended" profile (most printed and highest rated).'
  },
  {
    q: 'How long does printing and delivery take?',
    a: 'Each model’s print time appears in the calculator. Once confirmed, we will give you the exact completion date. Local pickup in Nha Trang or courier delivery nationwide.'
  },
  {
    q: 'How does payment work?',
    a: `Custom orders require full upfront payment before printing begins. Orders from ${formatKgLocale(DEPOSIT.fromGrams, 'en')} filament only require a ${DEPOSIT.percent}% deposit.`
  }
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a }
  }))
}

const PAGE_URL = `${SITE_URL}/in-theo-yeu-cau`

/** The custom print service, so Google can tie the page to the local shop. */
const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${PAGE_URL}#service`,
  name: 'In 3D theo yêu cầu tại Nha Trang, Khánh Hòa',
  serviceType: 'In 3D theo yêu cầu',
  description: `In 3D theo mẫu khách chọn bằng nhựa PETG tại xưởng ở ${BUSINESS.addressText}. Giá nhựa từ ${formatVnd(GRAM_PRICE_TIERS[0].price)}/gam theo tổng số nhựa của đơn, giờ máy ${formatVnd(PRICE_PER_HOUR)}/giờ.`,
  url: PAGE_URL,
  provider: { '@id': `${SITE_URL}/#business` },
  areaServed: [
    ...KHANH_HOA_AREAS.map((name) => ({ '@type': 'City', name })),
    { '@type': 'State', name: 'Khánh Hòa' },
    { '@type': 'Country', name: 'Việt Nam' }
  ],
  offers: {
    '@type': 'Offer',
    priceCurrency: 'VND',
    price: GRAM_PRICE_TIERS[0].price,
    description: `Giá nhựa từ ${formatVnd(GRAM_PRICE_TIERS[0].price)}/gam, không yêu cầu đơn tối thiểu`
  }
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: SITE_URL },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'In 3D theo yêu cầu',
      item: PAGE_URL
    }
  ]
}

const MAKERWORLD_URL = 'https://makerworld.com/vi'

function StepNumber({ n }: { n: number }) {
  return (
    <span className='w-9 h-9 shrink-0 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center'>
      {n}
    </span>
  )
}

export default async function CustomPrintGuidePage() {
  const locale: Locale = await getServerLocale()
  const t = getDictionary(locale)
  const cp = t.customPrint
  const calc = t.calculator
  const faqs = locale === 'ru' ? RU_FAQS : locale === 'en' ? EN_FAQS : FAQS
  const makerWorldUrl =
    locale === 'vi' ? MAKERWORLD_URL : 'https://makerworld.com/en'

  return (
    <div className='min-h-screen relative overflow-hidden bg-background'>
      <Header />

      <main className='py-8 relative z-10'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl'>
          <div className='text-center space-y-4 mb-10'>
            <Badge className='bg-primary text-primary-foreground'>
              <Printer className='w-3 h-3 mr-1' />
              {cp.badge}
            </Badge>
            <h1 className='text-3xl lg:text-4xl font-bold'>{cp.title}</h1>
            <p className='text-lg text-muted-foreground text-pretty'>
              {cp.intro}
            </p>
          </div>

          <ol className='space-y-8'>
            <li className='flex gap-4'>
              <StepNumber n={1} />
              <div className='space-y-3 min-w-0 flex-1'>
                <h2 className='text-xl font-bold pt-1'>{cp.step1Title}</h2>
                <p className='text-muted-foreground'>{cp.step1Desc}</p>
                <Button asChild size='sm' className='rounded-full'>
                  <a
                    href={makerWorldUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    {cp.openMakerWorld}
                    <ExternalLink className='w-3 h-3' />
                  </a>
                </Button>
              </div>
            </li>

            <li className='flex gap-4'>
              <StepNumber n={2} />
              <div className='space-y-3 min-w-0 flex-1'>
                <h2 className='text-xl font-bold pt-1'>{cp.step2Title}</h2>
                <p className='text-muted-foreground'>{cp.step2Desc}</p>
                <PrintQuoteCalculator />
                <div className='rounded-xl border border-border bg-muted/40 p-4 text-sm space-y-1'>
                  <p className='font-semibold text-foreground'>
                    {cp.pricePartsTitle}
                  </p>
                  <ul className='list-disc pl-5 text-muted-foreground space-y-1'>
                    <li>{cp.pricePart1}</li>
                    <li>
                      {cp.pricePart2Prefix}{' '}
                      <b className='text-foreground'>
                        {formatVnd(PRICE_PER_HOUR)}/{calc.perHourUnit}
                      </b>{' '}
                      {cp.pricePart2Suffix}
                    </li>
                    <li>{cp.pricePart3}</li>
                  </ul>
                  <p className='text-muted-foreground'>
                    {cp.priceExamplePrefix} 100 × {formatVnd(PRICE_PER_GRAM)} +
                    5 × {formatVnd(PRICE_PER_HOUR)} ={' '}
                    {formatVnd(100 * PRICE_PER_GRAM + 5 * PRICE_PER_HOUR)}.
                  </p>
                  <p className='font-semibold text-foreground pt-2'>
                    {cp.tierTitle}
                  </p>
                  <ul className='list-disc pl-5 text-muted-foreground space-y-1'>
                    {[...GRAM_PRICE_TIERS].reverse().map((tier, _i, all) => (
                      <li key={tier.fromGrams}>
                        {tier.fromGrams === 0
                          ? `${cp.tierUnderPrefix} ${formatKgLocale(all[1].fromGrams, locale)}`
                          : `${cp.tierFromPrefix} ${formatKgLocale(tier.fromGrams, locale)}`}{' '}
                        {cp.tierPlasticSuffix}{' '}
                        <b className='text-primary'>
                          {formatVnd(tier.price)}/{cp.perGramFull}
                        </b>
                      </li>
                    ))}
                  </ul>
                  <p className='text-muted-foreground'>{cp.tierFootnote}</p>
                </div>
              </div>
            </li>

            <li className='flex gap-4'>
              <StepNumber n={3} />
              <div className='space-y-3 min-w-0 flex-1'>
                <h2 className='text-xl font-bold pt-1'>{cp.step3Title}</h2>
                <p className='text-muted-foreground'>{cp.step3Desc}</p>
                <ul className='list-disc pl-5 text-sm text-muted-foreground space-y-1.5'>
                  <li>
                    {cp.step3Bullet1Before}{' '}
                    <b className='text-foreground'>{cp.step3Bullet1Bold1}</b>{' '}
                    {cp.step3Bullet1Mid}{' '}
                    <b className='text-foreground'>{cp.step3Bullet1Bold2}</b>.
                  </li>
                  <li>
                    {cp.step3Bullet2Before}{' '}
                    <span className='inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground'>
                      <Star className='w-3 h-3 fill-current' />
                      {calc.recommendedBadge}
                    </span>{' '}
                    {cp.step3Bullet2After}
                  </li>
                  <li>{cp.step3Bullet3}</li>
                </ul>
              </div>
            </li>

            <li className='flex gap-4'>
              <StepNumber n={4} />
              <div className='space-y-3 min-w-0 flex-1'>
                <h2 className='text-xl font-bold pt-1'>{cp.step4Title}</h2>
                <p className='text-muted-foreground'>{cp.step4Desc}</p>
                <FacebookOrderButton />
              </div>
            </li>
          </ol>

          <div className='mt-10 rounded-2xl border border-primary/30 bg-primary/5 p-5 space-y-4'>
            <p className='font-bold text-foreground'>{cp.notesTitle}</p>
            <ul className='list-disc pl-5 text-sm text-muted-foreground space-y-1.5'>
              <li>{cp.note1}</li>
              <li>{cp.note2}</li>
              <li>{cp.note3}</li>
              <li className='font-semibold text-foreground'>
                {cp.note4Prefix} {formatKgLocale(DEPOSIT.fromGrams, locale)}{' '}
                {cp.note4Mid} {DEPOSIT.percent}%.
              </li>
            </ul>
            <FacebookOrderButton />
          </div>

          <section className='mt-14 space-y-4'>
            <h2 className='text-2xl font-bold'>{cp.workshopTitle}</h2>
            <p className='text-muted-foreground'>
              {cp.workshopP1Before}{' '}
              {locale !== 'vi' ? t.footer.address : BUSINESS.addressText}{' '}
              {cp.workshopP1After}
            </p>
            <p className='text-muted-foreground'>
              {cp.workshopP2Prefix} {KHANH_HOA_AREAS.join(', ')}.{' '}
              {cp.workshopP2Suffix}
            </p>
            <div className='grid gap-4 sm:grid-cols-3'>
              <div className='rounded-xl border border-border bg-card p-4 space-y-1'>
                <h3 className='font-semibold'>{cp.feature1Title}</h3>
                <p className='text-sm text-muted-foreground'>
                  {cp.feature1Desc}
                </p>
              </div>
              <div className='rounded-xl border border-border bg-card p-4 space-y-1'>
                <h3 className='font-semibold'>{cp.feature2Title}</h3>
                <p className='text-sm text-muted-foreground'>
                  {cp.feature2Prefix} {formatVnd(GRAM_PRICE_TIERS[0].price)}/
                  {cp.perGramFull} {cp.feature2Mid} {formatVnd(PRICE_PER_HOUR)}/
                  {calc.perHourUnit}. {cp.feature2Suffix}
                </p>
              </div>
              <div className='rounded-xl border border-border bg-card p-4 space-y-1'>
                <h3 className='font-semibold'>{cp.feature3Title}</h3>
                <p className='text-sm text-muted-foreground'>
                  {cp.feature3Desc}
                </p>
              </div>
            </div>
          </section>

          <section className='mt-14 space-y-4'>
            <h2 className='text-2xl font-bold'>{cp.faqTitle}</h2>
            <div className='space-y-3'>
              {faqs.map((f) => (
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
          </section>

          <section className='mt-14 space-y-4'>
            <h2 className='text-2xl font-bold'>{cp.addressTitle}</h2>
            <p className='text-muted-foreground'>
              {BUSINESS.name} –{' '}
              {locale !== 'vi' ? t.footer.address : BUSINESS.addressText}.{' '}
              {cp.phoneZaloLabel}{' '}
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
                {cp.mapsLink}
              </a>
            </p>
            <iframe
              title={cp.mapIframeTitle}
              src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`}
              className='w-full h-72 rounded-xl border border-border'
              loading='lazy'
              referrerPolicy='no-referrer-when-downgrade'
            />
          </section>
        </div>
      </main>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Footer />
    </div>
  )
}
