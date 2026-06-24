// === Task (задача) ===
export interface Task {
  id: string
  title: string
  date: string // ISO date YYYY-MM-DD
  time?: string // HH:mm
  isDone: boolean
  isArchived: boolean
  priority: 1 | 2 | 3 // 1 — низкий, 2 — средний, 3 — высокий
  note?: string
  order: number // порядок сортировки
  createdAt: string // ISO timestamp
  completedAt?: string // ISO timestamp
}

// === Session (сессия: утро/вечер) ===
export type SessionType = 'morning' | 'evening'

export interface Session {
  id: string
  date: string // ISO date YYYY-MM-DD
  type: SessionType
  reflection?: string
  anxietyLevel?: number // 1–10
  gratitude?: string
  createdAt: string // ISO timestamp
}

// === Settings (настройки) ===
export interface Settings {
  maxDailyTasks: number // 3 по умолчанию
  reminderTimeMorning: string // HH:mm
  reminderTimeEvening: string // HH:mm
  theme: 'light' | 'dark' | 'system'
  soothingPhrases: boolean
  breathingReminder: boolean
}

export const DEFAULT_SETTINGS: Settings = {
  maxDailyTasks: 3,
  reminderTimeMorning: '08:00',
  reminderTimeEvening: '20:00',
  theme: 'light',
  soothingPhrases: true,
  breathingReminder: true,
}

// === Analytics (статистика) ===
export interface DayStats {
  date: string
  totalTasks: number
  completedTasks: number
  anxietyLevel?: number
}

export interface WeekStats {
  weekStart: string
  days: DayStats[]
  completionRate: number
  streak: number
}
