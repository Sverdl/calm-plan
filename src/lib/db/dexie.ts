import Dexie, { type EntityTable } from 'dexie'
import type { Task, Session, Settings } from '@/types'

export class CalmPlanDB extends Dexie {
  tasks!: EntityTable<Task, 'id'>
  sessions!: EntityTable<Session, 'id'>

  constructor() {
    super('calm-plan-db')

    this.version(1).stores({
      tasks: 'id, date, isDone, isArchived, priority, createdAt',
      sessions: 'id, date, type, createdAt',
    })

    this.version(2).stores({
      tasks: 'id, date, isDone, isArchived, priority, order, createdAt',
      sessions: 'id, date, type, createdAt',
    }).upgrade(async () => {
      await this.tasks.toCollection().modify((task: any) => {
        if (task.order === undefined || task.order === null) {
          task.order = new Date(task.createdAt).getTime()
        }
      })
    })
  }
}

export const db = new CalmPlanDB()
