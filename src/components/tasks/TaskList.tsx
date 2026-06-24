'use client'

import React, { useCallback, useRef, useState } from 'react'
import { ListChecks } from 'lucide-react'
import type { Task } from '@/types'
import { TaskCard } from './TaskCard'

interface TaskListProps {
  tasks: Task[]
  loading: boolean
  onToggle: (id: string, isDone: boolean) => void
  onArchive: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (task: Task) => void
  onReorder?: (orderedIds: string[]) => void
  selectedDate: string
}

export function TaskList({
  tasks,
  loading,
  onToggle,
  onArchive,
  onDelete,
  onEdit,
  onReorder,
  selectedDate,
}: TaskListProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null)
  const dragNode = useRef<HTMLElement | null>(null)

  const handleDragStart = useCallback(
    (e: React.DragEvent, index: number) => {
      setDragIndex(index)
      dragNode.current = e.target as HTMLElement
      e.dataTransfer.effectAllowed = 'move'
      e.dataTransfer.setData('text/plain', String(index))
      setTimeout(() => {
        if (dragNode.current) {
          dragNode.current.style.opacity = '0.4'
        }
      }, 0)
    },
    []
  )

  const handleDragOver = useCallback(
    (e: React.DragEvent, index: number) => {
      e.preventDefault()
      e.dataTransfer.dropEffect = 'move'
      if (dragIndex === null || dragIndex === index) return

      const reordered = [...tasks]
      const draggedItem = reordered[dragIndex]
      reordered.splice(dragIndex, 1)
      reordered.splice(index, 0, draggedItem)
      setDragIndex(index)
    },
    [dragIndex, tasks]
  )

  const handleDragEnd = useCallback(
    (e: React.DragEvent) => {
      if (dragNode.current) {
        dragNode.current.style.opacity = '1'
      }
      setDragIndex(null)
      dragNode.current = null
    },
    []
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      if (dragNode.current) {
        dragNode.current.style.opacity = '1'
      }
      if (onReorder && tasks.length > 0) {
        onReorder(tasks.map((t) => t.id))
      }
      setDragIndex(null)
      dragNode.current = null
    },
    [onReorder, tasks]
  )

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-16 bg-gray-50 rounded-xl animate-pulse"
          />
        ))}
      </div>
    )
  }

  if (tasks.length === 0) {
    const isToday = selectedDate === new Date().toISOString().slice(0, 10)
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <ListChecks className="w-12 h-12 text-gray-300 mb-3" />
        <p className="text-gray-400 font-medium">
          {isToday ? 'Нет задач на сегодня' : 'Нет задач на этот день'}
        </p>
        <p className="text-sm text-gray-300 mt-1">
          {isToday
            ? 'Добавьте до 3 задач, чтобы не перегружать себя'
            : 'Нажмите "Добавить задачу", чтобы запланировать'}
        </p>
      </div>
    )
  }

  return (
    <div
      className="space-y-2"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      {tasks.map((task, index) => (
        <div
          key={task.id}
          draggable
          onDragStart={(e) => handleDragStart(e, index)}
          onDragOver={(e) => handleDragOver(e, index)}
          onDragEnd={handleDragEnd}
          className={dragIndex === index ? 'opacity-30' : ''}
        >
          <TaskCard
            task={task}
            onToggle={onToggle}
            onArchive={onArchive}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        </div>
      ))}
    </div>
  )
}
