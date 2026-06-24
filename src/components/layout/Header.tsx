'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import { useOnlineStatus } from '@/lib/hooks/useOnlineStatus'
import { Wifi, WifiOff } from 'lucide-react'

const pageTitles: Record<string, string> = {
  '/': 'Мой день',
  '/morning': 'Утренняя сессия',
  '/evening': 'Вечерняя рефлексия',
  '/analytics': 'Аналитика',
  '/settings': 'Настройки',
}

export function Header() {
  const pathname = usePathname()
  const isOnline = useOnlineStatus()
  const title = pageTitles[pathname] ?? 'Calm Plan'

  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-lg border-b border-gray-100 z-40">
      <div className="flex items-center justify-between max-w-lg mx-auto px-4 py-3">
        <h1 className="text-lg font-semibold text-gray-800">{title}</h1>

        <div className="flex items-center gap-2">
          {!isOnline && (
            <span className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
              <WifiOff className="w-3 h-3" />
              Офлайн
            </span>
          )}
          {isOnline && (
            <span className="flex items-center gap-1 text-xs text-calm-600 bg-calm-50 px-2 py-1 rounded-full">
              <Wifi className="w-3 h-3" />
              Онлайн
            </span>
          )}
        </div>
      </div>
    </header>
  )
}
