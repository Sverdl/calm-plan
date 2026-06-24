import { getFirestoreDB } from './firebase'
import {
  collection,
  doc,
  setDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
} from 'firebase/firestore'
import { taskStore } from '@/lib/db/taskStore'
import { sessionStore } from '@/lib/db/sessionStore'
import { STORAGE_KEYS } from '@/lib/utils/constants'

class SyncService {
  private syncing = false

  async syncAll(): Promise<void> {
    if (this.syncing) return
    const db = getFirestoreDB()
    if (!db) return

    this.syncing = true
    try {
      await this.syncTasks(db)
      await this.syncSessions(db)
      localStorage.setItem(STORAGE_KEYS.LAST_SYNC, new Date().toISOString())
    } finally {
      this.syncing = false
    }
  }

  private async syncTasks(db: ReturnType<typeof getFirestoreDB>): Promise<void> {
    if (!db) return
    const tasks = await taskStore.getAll()

    for (const task of tasks) {
      const taskRef = doc(db, 'tasks', task.id)
      await setDoc(taskRef, {
        ...task,
        updatedAt: serverTimestamp(),
      })
    }
  }

  private async syncSessions(db: ReturnType<typeof getFirestoreDB>): Promise<void> {
    if (!db) return
    const sessions = await sessionStore.getAll()

    for (const session of sessions) {
      const sessionRef = doc(db, 'sessions', session.id)
      await setDoc(sessionRef, {
        ...session,
        updatedAt: serverTimestamp(),
      })
    }
  }

  async pullFromCloud(): Promise<void> {
    const db = getFirestoreDB()
    if (!db) return

    // Pull tasks
    const tasksSnapshot = await getDocs(collection(db, 'tasks'))
    for (const docSnap of tasksSnapshot.docs) {
      const data = docSnap.data() as any
      const existing = await taskStore.getById(docSnap.id)
      if (!existing) {
        await taskStore.add({
          title: data.title,
          date: data.date,
          time: data.time,
          isDone: data.isDone ?? false,
          isArchived: data.isArchived ?? false,
          priority: data.priority ?? 2,
          note: data.note,
        })
      }
    }
  }
}

export const syncService = new SyncService()
