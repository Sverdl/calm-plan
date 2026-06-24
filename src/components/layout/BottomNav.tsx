'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ListChecks, Sun, BarChart3, Settings } from 'lucide-react'

const navItems = [
  { href: '/', label: 'Задачи', icon: ListChecks },
  { href: '/morning', label: 'Утро', icon: Sun },
  { href: '/analytics', label: 'Аналитика', icon: BarChart3 },
  { href: '/settings', label: 'Настройки', icon: Settings },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 safe-area-bottom z-40">
      <div className="flex items-center justify-around max-w-lg mx-auto px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex flex-col items-center py-2 px-3 rounded-xl transition-colors
                ${isActive
                  ? 'text-calm-600'
                  : 'text-gray-400 hover:text-gray-600'
                }
              `}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs mt-0.5 font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
