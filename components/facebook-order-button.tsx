'use client'

import { useLocale } from '@/components/locale-provider'
import { Button } from '@/components/ui/button'
import { MESSENGER_URL } from '@/lib/gacha'

/** "Nhắn tin" button that opens a Messenger chat with the shop's page. */
export function FacebookOrderButton() {
  const { t } = useLocale()

  return (
    <Button
      asChild
      size='lg'
      className='rounded-full px-8 shadow-lg shadow-primary/20'
    >
      <a href={MESSENGER_URL} target='_blank' rel='noopener noreferrer'>
        {t.orderButton.message}
      </a>
    </Button>
  )
}
