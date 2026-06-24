'use client'

import React from 'react'
import { useOnlineStatus } from '@/lib/hooks/useOnlineStatus'
import { WifiOff, CloudOff } from 'lucide-react'

export function OfflineBanner() {
  const isOnline = useOnlineStatus()

  if (isOnline) return null

  return (
    <div className="bg-amber-50 border-b border-amber-200">
      <div className="max-w-lg mx-auto px-4 py-2 flex items-center gap-2">
        <CloudOff className="w-4 h-4 text-amber-600 flex-shrink-0" />
        <p className="text-sm text-amber-700">
          Вы офлайн. Данные сохраняются локально и синхронизируются при подключении.
        </p>
      </div>
    </div>
  )
}
