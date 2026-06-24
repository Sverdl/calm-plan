'use client'

import React from 'react'
import { ANXIETY_MIN, ANXIETY_MAX } from '@/lib/utils/constants'

interface AnxietySliderProps {
  value: number
  onChange: (value: number) => void
}

export function AnxietySlider({ value, onChange }: AnxietySliderProps) {
  const getColor = (level: number) => {
    if (level <= 3) return 'bg-green-400'
    if (level <= 6) return 'bg-warm-400'
    return 'bg-red-400'
  }

  const getLabel = (level: number) => {
    if (level <= 3) return 'Спокойно 🌿'
    if (level <= 6) return 'Средне 😐'
    return 'Тревожно 💙'
  }

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm text-gray-500">
        <span>Спокойно</span>
        <span className="font-medium text-gray-700">{getLabel(value)}</span>
        <span>Тревожно</span>
      </div>

      <input
        type="range"
        min={ANXIETY_MIN}
        max={ANXIETY_MAX}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer
          bg-gray-200 accent-calm-600"
        style={{
          background: `linear-gradient(to right, #4ade80, #f59e0b, #ef4444)`,
        }}
      />

      <div className="flex justify-between text-xs text-gray-400">
        <span>1</span>
        <span>5</span>
        <span>10</span>
      </div>
    </div>
  )
}
