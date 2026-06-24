'use client'

import React, { useState, useEffect } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { PRIORITY_LABELS } from '@/lib/utils/constants'
import type { Task } from '@/types'

interface EditTaskModalProps {
  task: Task | null
  isOpen: boolean
  onClose: () => void
  onSave: (id: string, changes: Partial<Task>) => void
}

export function EditTaskModal({ task, isOpen, onClose, onSave }: EditTaskModalProps) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<1 | 2 | 3>(2)
  const [time, setTime] = useState('')
  const [date, setDate] = useState('')
  const [note, setNote] = useState('')

  useEffect(() => {
    if (task) {
      setTitle(task.title)
      setPriority(task.priority)
      setTime(task.time ?? '')
      setDate(task.date)
      setNote(task.note ?? '')
    }
  }, [task])

  const handleSave = () => {
    if (!task || !title.trim()) return

    onSave(task.id, {
      title: title.trim(),
      priority,
      time: time || undefined,
      date,
      note: note.trim() || undefined,
    })
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Редактировать задачу">
      <div className="space-y-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Название задачи"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm
            focus:outline-none focus:ring-2 focus:ring-calm-400 focus:border-transparent"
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

        <div>
          <label className="text-xs text-gray-400 mb-1 block">Дата</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-sm
              focus:outline-none focus:ring-2 focus:ring-calm-400"
          />
        </div>

        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Заметка"
          className="w-full px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm
            focus:outline-none focus:ring-2 focus:ring-calm-400"
        />

        <div className="flex gap-2 pt-2">
          <Button onClick={handleSave} size="sm" disabled={!title.trim()}>
            Сохранить
          </Button>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Отмена
          </Button>
        </div>
      </div>
    </Modal>
  )
}
