'use client'

import React, { useState } from 'react'
import { Plus } from 'lucide-react'
import type { Task } from '@/types'
import { PRIORITY_LABELS } from '@/lib/utils/constants'
import { Button } from '@/components/ui/Button'
import { todayISO } from '@/lib/utils/date'

interface AddTaskFormProps {
  onAdd: (task: Omit<Task, 'id' | 'createdAt' | 'order'>) => void
  maxReached?: boolean
  selectedDate?: string
}

export function AddTaskForm({ onAdd, maxReached, selectedDate }: AddTaskFormProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<1 | 2 | 3>(2)
  const [time, setTime] = useState('')
  const [date, setDate] = useState(selectedDate ?? todayISO())
  const [note, setNote] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    try {
      await onAdd({
        title: title.trim(),
        date,
        time: time || undefined,
        isDone: false,
        isArchived: false,
        priority,
        note: note.trim() || undefined,
      })
    } catch (err) {
      console.error('Ошибка при добавлении задачи:', err)
      return
    }

    setTitle('')
    setTime('')
    setNote('')
    setPriority(2)
    setIsOpen(false)
  }

  if (!isOpen) {
    return (
      <Button
        variant="secondary"
        size="lg"
        className="w-full"
        onClick={() => {
          if (maxReached) return
          setDate(selectedDate ?? todayISO())
          setIsOpen(true)
        }}
        disabled={maxReached}
      >
        <Plus className="w-5 h-5" />
        Добавить задачу
      </Button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-calm-50 rounded-2xl p-4 space-y-3 border border-calm-100">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Что хотите сделать?"
        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm
          focus:outline-none focus:ring-2 focus:ring-calm-400 focus:border-transparent
          placeholder:text-gray-400"
        autoFocus
      />

      <div className="flex gap-2">
        <select
          value={priority}
          onChange={(e) => setPriority(Number(e.target.value) as 1 | 2 | 3)}
          className="flex-1 px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm
            focus:outline-none focus:ring-2 focus:ring-calm-400 appearance-none"
        >
          <option value={1}>{PRIORITY_LABELS[1]}</option>
          <option value={2}>{PRIORITY_LABELS[2]}</option>
          <option value={3}>{PRIORITY_LABELS[3]}</option>
        </select>

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm
            focus:outline-none focus:ring-2 focus:ring-calm-400"
        />
      </div>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm
          focus:outline-none focus:ring-2 focus:ring-calm-400"
      />

      <input
        type="text"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Заметка (необязательно)"
        className="w-full px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm
          focus:outline-none focus:ring-2 focus:ring-calm-400
          placeholder:text-gray-400"
      />

      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={!title.trim()}>
          Добавить
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setIsOpen(false)}
        >
          Отмена
        </Button>
      </div>
    </form>
  )
}
