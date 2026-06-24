'use client'

import React from 'react'
import { Header } from '@/components/layout/Header'
import { BottomNav } from '@/components/layout/BottomNav'
import { OfflineBanner } from '@/components/layout/OfflineBanner'
import { useNotifications } from '@/lib/hooks/useNotifications'

export function ClientLayout({ children }: { children: React.ReactNode }) {
  useNotifications()

  return (
    <>
      <Header />
      <OfflineBanner />
      <main className="min-h-screen">{children}</main>
      <BottomNav />
    </>
  )
}
