// Canonical site address and the shop's contact details, shared by metadata,
// the sitemap, the footer and the LocalBusiness structured data. Keep the
// address and phone identical to Google Business, Facebook and Zalo.
export const SITE_URL = 'https://www.hmworkshop.vn'

export const BUSINESS = {
  name: 'HMWorkshop',
  phone: '0984702938',
  phoneIntl: '+84984702938',
  email: 'ductn19970411@gmail.com',
  street: 'Phước Đồng',
  locality: 'Nha Trang',
  region: 'Khánh Hòa',
  addressText: 'Phước Đồng, Nam Nha Trang, Khánh Hòa',
  facebook: 'https://www.facebook.com/in3dhmworkshop',
  zalo: 'https://zalo.me/0984702938',
  tiktok: 'https://www.tiktok.com/@hmworkshop_official'
}

/** Google Maps search for the shop's address, shared by the map embed and structured data. */
export const MAP_QUERY = `${BUSINESS.street}, ${BUSINESS.locality}, ${BUSINESS.region}`
export const MAP_URL = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}`

/**
 * Towns in Khánh Hòa (including the former Ninh Thuận, merged into the
 * province in 2025) that the shop delivers to, for local search copy.
 */
export const KHANH_HOA_AREAS = [
  'Nha Trang',
  'Cam Ranh',
  'Ninh Hòa',
  'Diên Khánh',
  'Cam Lâm',
  'Vạn Ninh',
  'Khánh Vĩnh',
  'Khánh Sơn',
  'Phan Rang'
]

/** schema.org LocalBusiness for the shop, rendered once in the root layout. */
export const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: BUSINESS.name,
  alternateName: [
    'HMWorkshop – In 3D Nha Trang',
    'HMWorkshop – 3D Printing Nha Trang',
    'HMWorkshop – 3D-печать Нячанг'
  ],
  description:
    'Xưởng in 3D theo yêu cầu tại Nha Trang, Khánh Hòa: mô hình, quà tặng, móc khóa, đèn ngủ, decor in bằng nhựa PETG. Custom 3D printing in Nha Trang. 3D-печать на заказ в Нячанге.',
  url: SITE_URL,
  hasMap: MAP_URL,
  availableLanguage: ['Vietnamese', 'English', 'Russian'],
  knowsAbout: [
    'In 3D',
    'In 3D theo yêu cầu',
    'In mô hình 3D',
    'Nhựa PETG',
    'Quà tặng cá nhân hóa',
    '3D Printing Nha Trang',
    'Custom 3D Printing Vietnam',
    '3D-печать Нячанг',
    '3D-печать на заказ Вьетнам'
  ],
  makesOffer: {
    '@type': 'Offer',
    itemOffered: { '@id': `${SITE_URL}/in-theo-yeu-cau#service` }
  },
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-3d-print.jpg`,
  telephone: BUSINESS.phoneIntl,
  email: BUSINESS.email,
  priceRange: '100.000đ+',
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.locality,
    addressRegion: BUSINESS.region,
    addressCountry: 'VN'
  },
  areaServed: [
    ...KHANH_HOA_AREAS.map((name) => ({ '@type': 'City', name })),
    { '@type': 'City', name: 'Нячанг' },
    { '@type': 'State', name: 'Khánh Hòa' },
    { '@type': 'Country', name: 'Việt Nam' }
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00'
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday'],
      opens: '09:00',
      closes: '17:00'
    }
  ],
  sameAs: [BUSINESS.facebook, BUSINESS.tiktok, BUSINESS.zalo]
}

/** schema.org WebSite: tells Google the site name to show in results. */
export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: BUSINESS.name,
  alternateName: [
    'HM Workshop',
    'HMWorkshop In 3D Nha Trang',
    'HMWorkshop 3D Printing Nha Trang',
    'HMWorkshop 3D-печать Нячанг'
  ],
  url: SITE_URL,
  inLanguage: ['vi-VN', 'en-US', 'ru-RU'],
  publisher: { '@id': `${SITE_URL}/#business` }
}
