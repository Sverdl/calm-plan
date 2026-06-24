'use client'

import React from 'react'
import { Check, Trash2, Archive, Pencil, GripVertical } from 'lucide-react'
import type { Task } from '@/types'
import { PRIORITY_LABELS, PRIORITY_COLORS } from '@/lib/utils/constants'

interface TaskCardProps {
  task: Task
  onToggle: (id: string, isDone: boolean) => void
  onArchive: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (task: Task) => void
  dragHandleProps?: Record<string, any>
}

export function TaskCard({ task, onToggle, onArchive, onDelete, onEdit, dragHandleProps }: TaskCardProps) {
  return (
    <div
      className={`
        group flex items-start gap-2 p-4 rounded-xl border transition-all duration-200
        ${task.isDone
          ? 'bg-calm-50 border-calm-200 opacity-75'
          : 'bg-white border-gray-100 hover:border-calm-200 hover:shadow-sm'
        }
      `}
    >
      <div className="flex items-center gap-1 mt-0.5">
        <div
          {...dragHandleProps}
          className="p-1 cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500 transition-colors touch-none"
        >
          <GripVertical className="w-4 h-4" />
        </div>
        <button
          onClick={() => onToggle(task.id, !task.isDone)}
          className={`
            flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center
            transition-all duration-200
            ${task.isDone
              ? 'bg-calm-600 border-calm-600 text-white'
              : 'border-gray-300 hover:border-calm-400'
            }
          `}
        >
          {task.isDone && <Check className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span
            className={`
              inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
              ${PRIORITY_COLORS[task.priority]}
            `}
          >
            {PRIORITY_LABELS[task.priority]}
          </span>
          {task.time && (
            <span className="text-xs text-gray-400">{task.time}</span>
          )}
          {task.date !== new Date().toISOString().slice(0, 10) && (
            <span className="text-xs text-warm-500 bg-warm-50 px-1.5 py-0.5 rounded">
              {new Date(task.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}
            </span>
          )}
        </div>

        <p
          className={`
            text-sm font-medium
            ${task.isDone ? 'line-through text-gray-400' : 'text-gray-800'}
          `}
        >
          {task.title}
        </p>

        {task.note && (
          <p className="text-xs text-gray-400 mt-1 line-clamp-2">{task.note}</p>
        )}
      </div>

      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(task)}
          className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
          title="Редактировать"
        >
          <Pencil className="w-4 h-4" />
        </button>
        <button
          onClick={() => onArchive(task.id)}
          className="p-1.5 rounded-lg text-gray-400 hover:text-calm-600 hover:bg-calm-50 transition-colors"
          title="Архивировать"
        >
          <Archive className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
          title="Удалить"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
