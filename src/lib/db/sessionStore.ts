import { db } from './dexie'
import type { Session } from '@/types'
import { generateId, nowISO } from '@/lib/utils/date'

export const sessionStore = {
  async getAll(): Promise<Session[]> {
    return db.sessions.reverse().sortBy('createdAt')
  },

  async getByDate(date: string): Promise<Session[]> {
    return db.sessions
      .where('date')
      .equals(date)
      .toArray()
  },

  async getByDateAndType(date: string, type: Session['type']): Promise<Session | undefined> {
    return db.sessions
      .where({ date, type })
      .first()
  },

  async add(session: Omit<Session, 'id' | 'createdAt'>): Promise<string> {
    const id = generateId()
    await db.sessions.add({
      ...session,
      id,
      createdAt: nowISO(),
    })
    return id
  },

  async update(id: string, changes: Partial<Session>): Promise<void> {
    await db.sessions.update(id, changes)
  },

  async upsert(session: Omit<Session, 'id' | 'createdAt'>): Promise<string> {
    const existing = await this.getByDateAndType(session.date, session.type)
    if (existing) {
      await this.update(existing.id, session)
      return existing.id
    }
    return this.add(session)
  },
}
