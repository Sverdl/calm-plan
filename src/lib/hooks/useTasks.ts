'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Task } from '@/types'
import { taskStore } from '@/lib/db/taskStore'
import { todayISO } from '@/lib/utils/date'

export function useTasks(date?: string) {
  const day = date ?? todayISO()
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const data = await taskStore.getByDate(day)
    console.log('[useTasks] loaded', data.length, 'tasks for', day, data)
    setTasks(data)
    setLoading(false)
  }, [day])

  useEffect(() => {
    load()
  }, [load])

  const addTask = useCallback(
    async (task: Omit<Task, 'id' | 'createdAt' | 'order'>) => {
      await taskStore.add(task)
      await load()
    },
    [load]
  )

  const toggleDone = useCallback(
    async (id: string, isDone: boolean) => {
      await taskStore.toggleDone(id, isDone)
      await load()
    },
    [load]
  )

  const archiveTask = useCallback(
    async (id: string) => {
      await taskStore.archive(id)
      await load()
    },
    [load]
  )

  const deleteTask = useCallback(
    async (id: string) => {
      await taskStore.delete(id)
      await load()
    },
    [load]
  )

  const updateTask = useCallback(
    async (id: string, changes: Partial<Task>) => {
      await taskStore.update(id, changes)
      await load()
    },
    [load]
  )

  const reorderTasks = useCallback(
    async (orderedIds: string[]) => {
      const updates = orderedIds.map((id, index) => ({ id, order: index + 1 }))
      await taskStore.bulkReorder(updates)
      setTasks((prev) => {
        const map = new Map(prev.map((t) => [t.id, t]))
        return updates
          .map((u) => {
            const t = map.get(u.id)
            if (t) return { ...t, order: u.order }
            return null
          })
          .filter((t): t is Task => t !== null)
      })
    },
    []
  )

  return {
    tasks,
    loading,
    addTask,
    toggleDone,
    archiveTask,
    deleteTask,
    updateTask,
    reorderTasks,
    refresh: load,
  }
}
