'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Session } from '@/types'
import { sessionStore } from '@/lib/db/sessionStore'
import { todayISO } from '@/lib/utils/date'

export function useSessions(date?: string) {
  const day = date ?? todayISO()
  const [morningSession, setMorningSession] = useState<Session | undefined>()
  const [eveningSession, setEveningSession] = useState<Session | undefined>()
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const sessions = await sessionStore.getByDate(day)
    setMorningSession(sessions.find((s) => s.type === 'morning'))
    setEveningSession(sessions.find((s) => s.type === 'evening'))
    setLoading(false)
  }, [day])

  useEffect(() => {
    load()
  }, [load])

  const saveMorning = useCallback(
    async (data: { reflection?: string; anxietyLevel?: number; gratitude?: string }) => {
      await sessionStore.upsert({
        date: day,
        type: 'morning',
        ...data,
      })
      await load()
    },
    [day, load]
  )

  const saveEvening = useCallback(
    async (data: { reflection?: string; anxietyLevel?: number; gratitude?: string }) => {
      await sessionStore.upsert({
        date: day,
        type: 'evening',
        ...data,
      })
      await load()
    },
    [day, load]
  )

  return {
    morningSession,
    eveningSession,
    loading,
    saveMorning,
    saveEvening,
    refresh: load,
  }
}
