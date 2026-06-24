'use client'

import React, { useState, useEffect } from 'react'
import { BarChart3, TrendingUp, Brain } from 'lucide-react'
import { db } from '@/lib/db/dexie'
import { Card } from '@/components/ui/Card'
import { StreakChart } from '@/components/analytics/StreakChart'
import { CompletionRate } from '@/components/analytics/CompletionRate'
import { weekStart } from '@/lib/utils/date'
import { subDays, format, parseISO } from 'date-fns'

export default function AnalyticsPage() {
  const [totalTasks, setTotalTasks] = useState(0)
  const [completedTasks, setCompletedTasks] = useState(0)
  const [streak, setStreak] = useState(0)
  const [weekData, setWeekData] = useState<{ date: string; completed: number; total: number }[]>([])

  useEffect(() => {
    loadAnalytics()
  }, [])

  async function loadAnalytics() {
    const allTasks = await db.tasks
      .where('isArchived')
      .equals(0)
      .toArray()

    // Общая статистика
    setTotalTasks(allTasks.length)
    setCompletedTasks(allTasks.filter((t) => t.isDone).length)

    // Статистика за неделю
    const start = parseISO(weekStart())
    const weekDays: { date: string; completed: number; total: number }[] = []

    for (let i = 0; i < 7; i++) {
      const date = format(subDays(new Date(), 6 - i), 'yyyy-MM-dd')
      const dayTasks = allTasks.filter((t) => t.date === date)
      weekDays.push({
        date,
        completed: dayTasks.filter((t) => t.isDone).length,
        total: dayTasks.length,
      })
    }

    setWeekData(weekDays)

    // Серия
    let currentStreak = 0
    const today = format(new Date(), 'yyyy-MM-dd')

    for (let i = 0; i < 30; i++) {
      const date = format(subDays(parseISO(today), i), 'yyyy-MM-dd')
      const dayTasks = allTasks.filter((t) => t.date === date)
      const hasCompleted = dayTasks.some((t) => t.isDone)

      if (hasCompleted) {
        currentStreak++
      } else if (i > 0) {
        break
      }
    }

    setStreak(currentStreak)
  }

  return (
    <div className="page-container space-y-4">
      <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-calm-600" />
        Моя статистика
      </h2>

      {/* Общий прогресс */}
      <Card>
        <CompletionRate totalTasks={totalTasks} completedTasks={completedTasks} />
      </Card>

      {/* Серия */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-calm-600" />
          <h3 className="font-semibold text-gray-800">Неделя</h3>
        </div>
        <StreakChart streak={streak} weekData={weekData} />
      </Card>

      {/* Паттерны тревожности */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <Brain className="w-5 h-5 text-indigo-600" />
          <h3 className="font-semibold text-gray-800">Наблюдения</h3>
        </div>
        <p className="text-sm text-gray-500">
          Аналитика по тревожности будет доступна после нескольких дней ведения дневника.
          Записывай своё состояние утром и вечером, чтобы увидеть паттерны.
        </p>
      </Card>
    </div>
  )
}
