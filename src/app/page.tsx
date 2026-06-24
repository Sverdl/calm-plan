'use client'

import React, { useMemo, useState, useCallback } from 'react'
import Link from 'next/link'
import { Sun, Moon, Sparkles, ChevronLeft, ChevronRight, Calendar } from 'lucide-react'
import { useTasks } from '@/lib/hooks/useTasks'
import { useSessions } from '@/lib/hooks/useSessions'
import { TaskList } from '@/components/tasks/TaskList'
import { AddTaskForm } from '@/components/tasks/AddTaskForm'
import { EditTaskModal } from '@/components/tasks/EditTaskModal'
import { Card } from '@/components/ui/Card'
import { todayISO, formatDate } from '@/lib/utils/date'
import { MAX_TASKS_PER_DAY } from '@/lib/utils/constants'
import type { Task } from '@/types'

export default function HomePage() {
  const [selectedDate, setSelectedDate] = useState(todayISO())
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [showDatePicker, setShowDatePicker] = useState(false)

  const day = selectedDate
  const {
    tasks,
    loading,
    addTask,
    toggleDone,
    archiveTask,
    deleteTask,
    updateTask,
    reorderTasks,
  } = useTasks(day)
  const { morningSession, eveningSession } = useSessions(day)

  const completedCount = useMemo(
    () => tasks.filter((t) => t.isDone).length,
    [tasks]
  )

  const maxReached = tasks.length >= MAX_TASKS_PER_DAY
  const progressPercent = tasks.length > 0
    ? Math.round((completedCount / tasks.length) * 100)
    : 0

  const isToday = selectedDate === todayISO()

  const goToPrevDay = useCallback(() => {
    const d = new Date(selectedDate)
    d.setDate(d.getDate() - 1)
    setSelectedDate(d.toISOString().slice(0, 10))
  }, [selectedDate])

  const goToNextDay = useCallback(() => {
    const d = new Date(selectedDate)
    d.setDate(d.getDate() + 1)
    setSelectedDate(d.toISOString().slice(0, 10))
  }, [selectedDate])

  const handleEdit = useCallback((task: Task) => {
    setEditingTask(task)
  }, [])

  const handleSaveEdit = useCallback(
    (id: string, changes: Partial<Task>) => {
      updateTask(id, changes)
      setEditingTask(null)
    },
    [updateTask]
  )

  const handleReorder = useCallback(
    (orderedIds: string[]) => {
      reorderTasks(orderedIds)
    },
    [reorderTasks]
  )

  const displayLabel = isToday ? 'Сегодня' : formatDate(selectedDate)

  return (
    <div className="page-container space-y-4">
      {/* Дата и навигация */}
      <div className="flex items-center gap-2">
        <button
          onClick={goToPrevDay}
          className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-500" />
        </button>

        <button
          onClick={() => setShowDatePicker(!showDatePicker)}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl
            hover:bg-gray-100 transition-colors"
        >
          <Calendar className="w-5 h-5 text-calm-600" />
          <span className="font-semibold text-gray-800">{displayLabel}</span>
          {!isToday && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedDate(todayISO())
              }}
              className="text-xs text-calm-600 bg-calm-50 px-2 py-1 rounded-full hover:bg-calm-100"
            >
              Сегодня
            </button>
          )}
        </button>

        <button
          onClick={goToNextDay}
          className="p-2 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      {showDatePicker && (
        <Card className="animate-fade-in">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value)
              setShowDatePicker(false)
            }}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm
              focus:outline-none focus:ring-2 focus:ring-calm-400"
            autoFocus
          />
        </Card>
      )}

      {/* Приветствие */}
      <Card className="bg-gradient-to-br from-calm-500 to-calm-700 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-1">{displayLabel}</h2>
            <p className="text-calm-100 text-sm">
              {tasks.length === 0
                ? isToday ? 'Чистый лист — начни с малого' : 'Ничего не запланировано'
                : `${completedCount} из ${tasks.length} выполнено`
              }
            </p>
          </div>
          <Sparkles className="w-8 h-8 text-calm-200" />
        </div>
        {tasks.length > 0 && (
          <div className="mt-3 w-full bg-white/20 rounded-full h-1.5">
            <div
              className="bg-white h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}
      </Card>

      {/* Быстрые ссылки на сессии (только для сегодня) */}
      {isToday && (
        <div className="grid grid-cols-2 gap-3">
          <Link href="/morning">
            <Card className="flex items-center gap-3 hover:shadow-md transition-shadow">
              <div className="p-2 bg-warm-100 rounded-xl">
                <Sun className="w-5 h-5 text-warm-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">Утро</p>
                <p className="text-xs text-gray-400">
                  {morningSession ? '✅ Записано' : 'Записать'}
                </p>
              </div>
            </Card>
          </Link>

          <Link href="/evening">
            <Card className="flex items-center gap-3 hover:shadow-md transition-shadow">
              <div className="p-2 bg-indigo-100 rounded-xl">
                <Moon className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">Вечер</p>
                <p className="text-xs text-gray-400">
                  {eveningSession ? '✅ Записано' : 'Рефлексия'}
                </p>
              </div>
            </Card>
          </Link>
        </div>
      )}

      {/* Список задач */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-gray-800">
            Задачи
            {tasks.length > 0 && (
              <span className="text-gray-400 font-normal ml-1">
                ({tasks.length}/{MAX_TASKS_PER_DAY})
              </span>
            )}
          </h3>
          {maxReached && (
            <span className="text-xs text-warm-600 bg-warm-50 px-2 py-1 rounded-full">
              Лимит
            </span>
          )}
        </div>

        <TaskList
          tasks={tasks}
          loading={loading}
          onToggle={toggleDone}
          onArchive={archiveTask}
          onDelete={deleteTask}
          onEdit={handleEdit}
          onReorder={handleReorder}
          selectedDate={selectedDate}
        />

        <div className="mt-3">
          <AddTaskForm
            onAdd={addTask}
            maxReached={maxReached}
            selectedDate={selectedDate}
          />
        </div>
      </div>

      {/* Совет дня (только сегодня) */}
      {isToday && (
        <Card className="bg-calm-50 border-calm-100">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-calm-500 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-calm-800">Совет дня</p>
              <p className="text-sm text-calm-600 mt-0.5">
                Если чувствуешь тревогу — попробуй разбить задачу на маленькие шаги.
                Сделай первый, самый маленький шаг прямо сейчас.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Модалка редактирования */}
      <EditTaskModal
        task={editingTask}
        isOpen={!!editingTask}
        onClose={() => setEditingTask(null)}
        onSave={handleSaveEdit}
      />
    </div>
  )
}
