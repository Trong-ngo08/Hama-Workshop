import { createClient } from '@/lib/supabase/server'
import { SITE_URL as BASE_URL } from '@/lib/site'
import { productPath } from '@/lib/product-url'
import type { MetadataRoute } from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = await createClient()

  const { data: products } = await supabase
    .from('products')
    .select('id, slug, updated_at')
    .eq('is_visible', true)

  const productUrls: MetadataRoute.Sitemap = (products || []).map(
    (product) => ({
      url: `${BASE_URL}${productPath(product)}`,
      lastModified: product.updated_at
        ? new Date(product.updated_at)
        : new Date(),
      changeFrequency: 'weekly',
      priority: 0.8
    })
  )

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
      alternates: {
        languages: {
          vi: BASE_URL,
          en: `${BASE_URL}/en`,
          ru: `${BASE_URL}/ru`
        }
      }
    },
    {
      url: `${BASE_URL}/en`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
      alternates: {
        languages: {
          vi: BASE_URL,
          en: `${BASE_URL}/en`,
          ru: `${BASE_URL}/ru`
        }
      }
    },
    {
      url: `${BASE_URL}/ru`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.95,
      alternates: {
        languages: {
          vi: BASE_URL,
          en: `${BASE_URL}/en`,
          ru: `${BASE_URL}/ru`
        }
      }
    },
    {
      url: `${BASE_URL}/products`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9
    },
    {
      url: `${BASE_URL}/in-theo-yeu-cau`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9
    },
    {
      url: `${BASE_URL}/moc-khoa`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9
    },
    {
      url: `${BASE_URL}/feedbacks`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6
    },
    ...productUrls
  ]
}
