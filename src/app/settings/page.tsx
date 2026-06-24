'use client'

import React, { useState, useEffect } from 'react'
import { Bell, Moon, Sun, Sparkles, Wind, ListChecks } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { settingsStore } from '@/lib/db/settingsStore'
import { syncService } from '@/lib/sync/syncService'
import { useOnlineStatus } from '@/lib/hooks/useOnlineStatus'
import type { Settings } from '@/types'

export default function SettingsPage() {
  const isOnline = useOnlineStatus()
  const [settings, setSettings] = useState<Settings>(settingsStore.get())
  const [syncing, setSyncing] = useState(false)
  const [lastSync, setLastSync] = useState<string | null>(null)

  useEffect(() => {
    const last = localStorage.getItem('calm-plan-last-sync')
    if (last) setLastSync(last)
  }, [])

  const update = (changes: Partial<Settings>) => {
    const updated = settingsStore.update(changes)
    setSettings(updated)
  }

  const handleSync = async () => {
    if (!isOnline) return
    setSyncing(true)
    try {
      await syncService.syncAll()
      setLastSync(new Date().toISOString())
    } finally {
      setSyncing(false)
    }
  }

  return (
    <div className="page-container space-y-4">
      <h2 className="text-lg font-semibold text-gray-800">Настройки</h2>

      {/* Лимит задач */}
      <Card>
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-calm-100 rounded-xl">
            <ListChecks className="w-5 h-5 text-calm-600" />
          </div>
          <h3 className="font-medium text-gray-800">Максимум задач в день</h3>
        </div>
        <div className="flex gap-2">
          {[2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => update({ maxDailyTasks: n })}
              className={`
                flex-1 py-2 rounded-xl text-sm font-medium transition-colors
                ${settings.maxDailyTasks === n
                  ? 'bg-calm-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }
              `}
            >
              {n}
            </button>
          ))}
        </div>
      </Card>

      {/* Напоминания */}
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-warm-100 rounded-xl">
            <Bell className="w-5 h-5 text-warm-600" />
          </div>
          <h3 className="font-medium text-gray-800">Напоминания</h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sun className="w-4 h-4 text-warm-500" />
              <span className="text-sm text-gray-600">Утро</span>
            </div>
            <input
              type="time"
              value={settings.reminderTimeMorning}
              onChange={(e) => update({ reminderTimeMorning: e.target.value })}
              className="px-3 py-1.5 rounded-xl border border-gray-200 text-sm"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Moon className="w-4 h-4 text-indigo-500" />
              <span className="text-sm text-gray-600">Вечер</span>
            </div>
            <input
              type="time"
              value={settings.reminderTimeEvening}
              onChange={(e) => update({ reminderTimeEvening: e.target.value })}
              className="px-3 py-1.5 rounded-xl border border-gray-200 text-sm"
            />
          </div>
        </div>
      </Card>

      {/* Функции */}
      <Card>
        <div className="space-y-4">
          <label className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-calm-500" />
              <div>
                <p className="text-sm font-medium text-gray-800">Успокаивающие фразы</p>
                <p className="text-xs text-gray-400">Показывать поддерживающие сообщения</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.soothingPhrases}
              onChange={(e) => update({ soothingPhrases: e.target.checked })}
              className="w-5 h-5 rounded accent-calm-600"
            />
          </label>

          <label className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Wind className="w-5 h-5 text-indigo-500" />
              <div>
                <p className="text-sm font-medium text-gray-800">Напоминание о дыхании</p>
                <p className="text-xs text-gray-400">Раз в несколько часов</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.breathingReminder}
              onChange={(e) => update({ breathingReminder: e.target.checked })}
              className="w-5 h-5 rounded accent-calm-600"
            />
          </label>
        </div>
      </Card>

      {/* Синхронизация */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium text-gray-800 mb-1">Синхронизация с облаком</h3>
            <p className="text-xs text-gray-400">
              {lastSync
                ? `Последняя синхронизация: ${new Date(lastSync).toLocaleString('ru-RU')}`
                : 'Ещё не синхронизировано'}
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleSync}
            disabled={syncing || !isOnline}
          >
            {syncing ? 'Синхронизация...' : 'Синхр.'}
          </Button>
        </div>
      </Card>

      {/* О приложении */}
      <Card>
        <h3 className="font-medium text-gray-800 mb-1">О приложении</h3>
        <p className="text-sm text-gray-400">
          Calm Plan v1.0 — дневник для мягкого планирования и отслеживания состояния.
          Работает полностью офлайн.
        </p>
      </Card>
    </div>
  )
}
