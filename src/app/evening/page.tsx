'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { useSessions } from '@/lib/hooks/useSessions'
import { useTasks } from '@/lib/hooks/useTasks'
import { EveningSession } from '@/components/sessions/EveningSession'
import { todayISO } from '@/lib/utils/date'

export default function EveningPage() {
  const router = useRouter()
  const day = todayISO()
  const { eveningSession, saveEvening } = useSessions(day)
  const { tasks } = useTasks(day)

  const completedCount = tasks.filter((t) => t.isDone).length
  const totalCount = tasks.length

  return (
    <div className="page-container space-y-4">
      <button
        onClick={() => router.push('/')}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm">На главную</span>
      </button>

      <EveningSession
        session={eveningSession}
        completedCount={completedCount}
        totalCount={totalCount}
        onSave={saveEvening}
      />

      {/* Успокаивающее сообщение */}
      {!eveningSession && (
        <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-5 border border-indigo-100">
          <h4 className="font-medium text-gray-800 mb-2">💙 Важно помнить</h4>
          <p className="text-sm text-gray-500">
            Твоя ценность не зависит от того, сколько задач ты выполнил(а).
            Даже если сегодня сделано не всё — ты молодец, что уделил(а) время себе.
          </p>
        </div>
      )}
    </div>
  )
}
