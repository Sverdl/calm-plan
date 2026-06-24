'use client'

import React, { useState } from 'react'
import { Moon, Heart } from 'lucide-react'
import type { Session } from '@/types'
import { Button } from '@/components/ui/Button'
import { AnxietySlider } from './AnxietySlider'

interface EveningSessionProps {
  session?: Session
  completedCount: number
  totalCount: number
  onSave: (data: { reflection?: string; anxietyLevel?: number; gratitude?: string }) => void
}

export function EveningSession({
  session,
  completedCount,
  totalCount,
  onSave,
}: EveningSessionProps) {
  const [anxietyLevel, setAnxietyLevel] = useState(session?.anxietyLevel ?? 5)
  const [reflection, setReflection] = useState(session?.reflection ?? '')
  const [saved, setSaved] = useState(!!session)

  const handleSave = () => {
    onSave({ anxietyLevel, reflection: reflection.trim() || undefined })
    setSaved(true)
  }

  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  if (saved && session) {
    return (
      <div className="bg-indigo-50 rounded-2xl p-5 border border-indigo-100">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-indigo-100 rounded-xl">
            <Moon className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">День завершён 🌙</h3>
            <p className="text-sm text-gray-400">
              Уровень тревоги: {session.anxietyLevel}/10
            </p>
          </div>
        </div>
        {session.reflection && (
          <p className="text-sm text-gray-600 bg-white rounded-xl p-3">
            {session.reflection}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-5 border border-indigo-100">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-indigo-100 rounded-xl">
          <Moon className="w-5 h-5 text-indigo-600" />
        </div>
        <h3 className="font-semibold text-gray-800">Вечерняя рефлексия</h3>
      </div>

      <div className="space-y-4">
        <div className="bg-white rounded-xl p-4 text-center">
          <p className="text-sm text-gray-500 mb-1">Выполнено задач</p>
          <p className="text-2xl font-bold text-calm-600">
            {completedCount} / {totalCount}
          </p>
          {totalCount > 0 && (
            <div className="w-full bg-gray-100 rounded-full h-2 mt-2">
              <div
                className="bg-calm-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600 mb-2 block">
            Уровень тревоги вечером
          </label>
          <AnxietySlider value={anxietyLevel} onChange={setAnxietyLevel} />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600 mb-2 block">
            Как прошёл твой день?
          </label>
          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder="Что получилось? Что было сложным?"
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm
              focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
              placeholder:text-gray-400 resize-none"
          />
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Heart className="w-4 h-4 text-indigo-500" />
          <span>Ты сделал(а) всё, что смог(ла) — это уже отлично</span>
        </div>

        <Button onClick={handleSave} className="w-full" size="lg">
          Сохранить вечер
        </Button>
      </div>
    </div>
  )
}
