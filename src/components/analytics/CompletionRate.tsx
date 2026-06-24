'use client'

import React from 'react'
import { ProgressRing } from '@/components/ui/ProgressRing'

interface CompletionRateProps {
  totalTasks: number
  completedTasks: number
}

export function CompletionRate({ totalTasks, completedTasks }: CompletionRateProps) {
  const rate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0

  return (
    <div className="flex flex-col items-center">
      <ProgressRing progress={rate} />
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-500">
          Выполнено <strong className="text-gray-800">{completedTasks}</strong> из{' '}
          <strong className="text-gray-800">{totalTasks}</strong> задач
        </p>
      </div>
    </div>
  )
}
