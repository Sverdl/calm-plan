import type { Settings } from '@/types'
import { DEFAULT_SETTINGS } from '@/types'
import { STORAGE_KEYS } from '@/lib/utils/constants'

export const settingsStore = {
  get(): Settings {
    if (typeof window === 'undefined') return DEFAULT_SETTINGS
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS)
      if (raw) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
      }
    } catch {
      // ignore
    }
    return DEFAULT_SETTINGS
  },

  save(settings: Settings): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
  },

  update(changes: Partial<Settings>): Settings {
    const current = this.get()
    const updated = { ...current, ...changes }
    this.save(updated)
    return updated
  },
}
