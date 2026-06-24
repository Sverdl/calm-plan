import { db } from './dexie'
import type { Task } from '@/types'
import { generateId, nowISO, todayISO } from '@/lib/utils/date'

export const taskStore = {
  async getAll(): Promise<Task[]> {
    const tasks = await db.tasks
      .where('isArchived')
      .equals(false)
      .toArray()
    tasks.sort((a, b) => (a.order ?? new Date(a.createdAt).getTime()) - (b.order ?? new Date(b.createdAt).getTime()))
    return tasks
  },

  async getByDate(date: string): Promise<Task[]> {
    const tasks = await db.tasks
      .where('date')
      .equals(date)
      .filter((t) => !t.isArchived)
      .toArray()
    tasks.sort((a, b) => (a.order ?? new Date(a.createdAt).getTime()) - (b.order ?? new Date(b.createdAt).getTime()))
    return tasks
  },

  async getById(id: string): Promise<Task | undefined> {
    return db.tasks.get(id)
  },

  async getMaxOrder(date: string): Promise<number> {
    const tasks = await db.tasks
      .where('date')
      .equals(date)
      .filter((t) => !t.isArchived)
      .toArray()
    if (tasks.length === 0) return 0
    return Math.max(...tasks.map((t) => t.order), 0)
  },

  async add(task: Omit<Task, 'id' | 'createdAt' | 'order'>): Promise<string> {
    const id = generateId()
    const maxOrder = await this.getMaxOrder(task.date)
    await db.tasks.add({
      ...task,
      id,
      order: maxOrder + 1,
      createdAt: nowISO(),
    } as Task)
    return id
  },

  async update(id: string, changes: Partial<Task>): Promise<void> {
    await db.tasks.update(id, changes)
  },

  async toggleDone(id: string, isDone: boolean): Promise<void> {
    await db.tasks.update(id, {
      isDone,
      completedAt: isDone ? nowISO() : undefined,
    })
  },

  async archive(id: string): Promise<void> {
    await db.tasks.update(id, { isArchived: true })
  },

  async delete(id: string): Promise<void> {
    await db.tasks.delete(id)
  },

  async reorder(id: string, newOrder: number): Promise<void> {
    await db.tasks.update(id, { order: newOrder })
  },

  async bulkReorder(updates: { id: string; order: number }[]): Promise<void> {
    await db.transaction('rw', db.tasks, async () => {
      for (const u of updates) {
        await db.tasks.update(u.id, { order: u.order })
      }
    })
  },

  async getTodayCount(): Promise<number> {
    const today = todayISO()
    const tasks = await db.tasks
      .where('date')
      .equals(today)
      .filter((t) => !t.isArchived)
      .toArray()
    return tasks.length
  },
}
