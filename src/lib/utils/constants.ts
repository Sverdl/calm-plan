export const APP_NAME = 'Calm Plan'
export const APP_DESCRIPTION = 'Дневник для планирования дня и отслеживания задач'

export const STORAGE_KEYS = {
  SETTINGS: 'calm-plan-settings',
  LAST_SYNC: 'calm-plan-last-sync',
} as const

export const PRIORITY_LABELS: Record<number, string> = {
  1: 'Можно сделать',
  2: 'Важно сделать',
  3: 'Обязательно сделать',
}

export const PRIORITY_COLORS: Record<number, string> = {
  1: 'bg-calm-100 text-calm-700',
  2: 'bg-warm-100 text-warm-700',
  3: 'bg-red-100 text-red-700',
}

export const MAX_TASKS_PER_DAY = 3
export const ANXIETY_MIN = 1
export const ANXIETY_MAX = 10
