'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { useSessions } from '@/lib/hooks/useSessions'
import { useTasks } from '@/lib/hooks/useTasks'
import { MorningSession } from '@/components/sessions/MorningSession'
import { Button } from '@/components/ui/Button'
import { todayISO } from '@/lib/utils/date'

export default function MorningPage() {
  const router = useRouter()
  const day = todayISO()
  const { morningSession, saveMorning } = useSessions(day)
  const { tasks } = useTasks(day)

  const todoCount = tasks.filter((t) => !t.isDone).length

  return (
    <div className="page-container space-y-4">
      <button
        onClick={() => router.push('/')}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm">На главную</span>
      </button>

      <MorningSession
        session={morningSession}
        onSave={saveMorning}
      />

      {/* Мягкое планирование */}
      {!morningSession && (
        <div className="card-soft">
          <h4 className="font-medium text-gray-800 mb-2">🌿 Мягкое планирование</h4>
          <p className="text-sm text-gray-500">
            Не ставь себе слишком много. Лучше сделать 2 маленьких дела, чем ничего не
            сделать из 10 больших. Осталось задач на сегодня: <strong>{todoCount}</strong>.
          </p>
        </div>
      )}

      {/* Аффирмация */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 text-center">
        <p className="text-lg text-calm-700 italic">
          &ldquo;Ты уже сделал(а) важный шаг — запланировать свой день.&rdquo;
        </p>
      </div>
    </div>
  )
}
