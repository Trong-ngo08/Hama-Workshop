import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { getDictionary } from '@/lib/i18n'
import { getServerLocale } from '@/lib/i18n-server'
import { createServerClient } from '@supabase/ssr'
import { MessageSquare } from 'lucide-react'
import { cookies } from 'next/headers'
import type { FeedbackItem } from '@/types/feedback'
import type { Metadata } from 'next'
import FeedbacksClient from './feedbacks-client'

export const metadata: Metadata = {
  title: 'Feedback khách hàng',
  description:
    'Hình ảnh và cảm nhận thực tế của khách đã in 3D tại HMWorkshop, xưởng in 3D theo yêu cầu ở Nha Trang.',
  alternates: { canonical: '/feedbacks' }
}

async function getFeedbacks(): Promise<FeedbackItem[]> {
  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        }
      }
    }
  )

  const { data, error } = await supabase
    .from('feedbacks')
    .select('*, feedback_images(id, image_url, display_order)')
    .eq('is_active', true)
    .order('display_order', { ascending: true })

  if (error) {
    console.error('Error fetching feedbacks:', error)
    return []
  }

  return (data || []).map((item) => ({
    ...item,
    feedback_images: item.feedback_images || [],
  }))
}

export default async function FeedbacksPage() {
  const [feedbacks, locale] = await Promise.all([
    getFeedbacks(),
    getServerLocale()
  ])
  const fb = getDictionary(locale).feedbacks

  return (
    <div className='min-h-screen relative overflow-hidden bg-background'>
      <Header />

      <main className='py-8 relative z-10'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <section className='py-8 lg:py-12'>
            <div className='text-center space-y-4 mb-14'>
              <h1 className='text-4xl lg:text-5xl font-bold text-balance text-foreground'>
                {fb.title}
              </h1>
              <p className='text-lg text-muted-foreground max-w-2xl mx-auto text-pretty'>
                {fb.subtitle}
              </p>
            </div>

            {feedbacks.length === 0 ? (
              <div className='text-center py-20 text-muted-foreground'>
                <MessageSquare className='w-12 h-12 mx-auto mb-4 opacity-30' />
                <p>{fb.empty}</p>
              </div>
            ) : (
              <FeedbacksClient feedbacks={feedbacks} />
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
