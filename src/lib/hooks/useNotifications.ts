'use client'

import { useEffect } from 'react'
import { pushService } from '@/lib/notifications/pushService'
import { settingsStore } from '@/lib/db/settingsStore'

export function useNotifications() {
  useEffect(() => {
    const settings = settingsStore.get()
    if (!settings.soothingPhrases) return

    pushService.register()

    // Проверка каждые 30 минут — нужно ли показать напоминание
    const interval = setInterval(() => {
      const now = new Date()
      const hours = now.getHours()
      const minutes = now.getMinutes()
      const timeStr = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`

      const currentSettings = settingsStore.get()

      if (timeStr === currentSettings.reminderTimeMorning) {
        pushService.sendNotification(
          'Доброе утро ☀️',
          'Самое время запланировать свой день. Какие 3 главные задачи ты хочешь выполнить?'
        )
      }

      if (timeStr === currentSettings.reminderTimeEvening) {
        pushService.sendNotification(
          'Вечерняя рефлексия 🌙',
          'Как прошёл твой день? Отметь выполненные задачи и запиши свои мысли.'
        )
      }
    }, 60_000) // каждую минуту проверяем совпадение времени

    return () => clearInterval(interval)
  }, [])
}
