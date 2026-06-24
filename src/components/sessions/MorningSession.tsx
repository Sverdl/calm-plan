'use client'

import React, { useState } from 'react'
import { Sun, Sparkles } from 'lucide-react'
import type { Session } from '@/types'
import { Button } from '@/components/ui/Button'
import { AnxietySlider } from './AnxietySlider'

interface MorningSessionProps {
  session?: Session
  onSave: (data: { reflection?: string; anxietyLevel?: number; gratitude?: string }) => void
}

export function MorningSession({ session, onSave }: MorningSessionProps) {
  const [anxietyLevel, setAnxietyLevel] = useState(session?.anxietyLevel ?? 5)
  const [gratitude, setGratitude] = useState(session?.gratitude ?? '')
  const [saved, setSaved] = useState(!!session)

  const handleSave = () => {
    onSave({ anxietyLevel, gratitude: gratitude.trim() || undefined })
    setSaved(true)
  }

  if (saved && session) {
    return (
      <div className="bg-calm-50 rounded-2xl p-5 border border-calm-100">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-calm-100 rounded-xl">
            <Sun className="w-5 h-5 text-calm-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">Утро уже записано ☀️</h3>
            <p className="text-sm text-gray-400">
              Уровень тревоги: {session.anxietyLevel}/10
            </p>
          </div>
        </div>
        {session.gratitude && (
          <p className="text-sm text-gray-600 bg-white rounded-xl p-3">
            {session.gratitude}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-calm-50 to-white rounded-2xl p-5 border border-calm-100">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-calm-100 rounded-xl">
          <Sun className="w-5 h-5 text-calm-600" />
        </div>
        <h3 className="font-semibold text-gray-800">Доброе утро! Как ты себя чувствуешь?</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-600 mb-2 block">
            Уровень тревоги прямо сейчас
          </label>
          <AnxietySlider value={anxietyLevel} onChange={setAnxietyLevel} />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-600 mb-2 block">
            За что ты благодарен сегодня?
          </label>
          <textarea
            value={gratitude}
            onChange={(e) => setGratitude(e.target.value)}
            placeholder="Напишите 1-2 вещи..."
            rows={2}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm
              focus:outline-none focus:ring-2 focus:ring-calm-400 focus:border-transparent
              placeholder:text-gray-400 resize-none"
          />
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Sparkles className="w-4 h-4 text-calm-500" />
          <span>Совет: начните с самого важного дела</span>
        </div>

        <Button onClick={handleSave} className="w-full" size="lg">
          Сохранить утро
        </Button>
      </div>
    </div>
  )
}
