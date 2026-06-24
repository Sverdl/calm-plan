'use client'

import React from 'react'
import { Flame } from 'lucide-react'

interface StreakChartProps {
  streak: number
  weekData: { date: string; completed: number; total: number }[]
}

export function StreakChart({ streak, weekData }: StreakChartProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 bg-warm-50 rounded-xl p-4">
        <Flame className="w-8 h-8 text-warm-500" />
        <div>
          <p className="text-sm text-gray-500">Текущая серия</p>
          <p className="text-2xl font-bold text-warm-600">
            {streak} {streak === 1 ? 'день' : streak < 5 ? 'дня' : 'дней'}
          </p>
        </div>
      </div>

      <div className="flex justify-between gap-1">
        {weekData.map((day) => {
          const height = day.total > 0 ? (day.completed / day.total) * 100 : 0
          const dayName = new Date(day.date).toLocaleDateString('ru-RU', { weekday: 'short' })

          return (
            <div key={day.date} className="flex flex-col items-center gap-1 flex-1">
              <div className="relative w-full h-16 bg-gray-50 rounded-lg overflow-hidden">
                <div
                  className="absolute bottom-0 left-0 right-0 bg-calm-400 rounded-t-lg transition-all duration-300"
                  style={{ height: `${height}%` }}
                />
                {height > 0 && (
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                    {day.completed}
                  </span>
                )}
              </div>
              <span className="text-xs text-gray-400">{dayName}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
