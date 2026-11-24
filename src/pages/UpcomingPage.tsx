import { useMemo, useState } from 'react'
import { TaskForm } from '../components/TaskForm'
import { TaskList } from '../components/TaskList'
import { useTasks } from '../hooks/useTasks'
import { addDays, toDateKey } from '../utils/date'

export function UpcomingPage() {
  const { tasks } = useTasks()
  const [tab, setTab] = useState<'week' | 'month'>('week')
  const [showForm, setShowForm] = useState(false)
  const today = new Date()
  const todayKey = toDateKey(today)

  const upcoming = useMemo(() => tasks.filter((task) => {
    if (task.completed) return false
    const due = new Date(`${task.dueDate}T12:00:00`)
    if (tab === 'week') return task.dueDate > todayKey && task.dueDate <= toDateKey(addDays(today, 7))
    return due.getFullYear() === today.getFullYear() && due.getMonth() === today.getMonth()
  }), [tasks, tab, todayKey, today])

  return (
    <div className="page">
      <header className="page-header">
        <div><p className="eyebrow">Plan ahead</p><h1>Upcoming</h1></div>
        <button className="button primary" type="button" onClick={() => setShowForm(true)}>+ Add task</button>
      </header>
      <div className="tabs" role="tablist">
        <button className={tab === 'week' ? 'active' : ''} type="button" onClick={() => setTab('week')}>Next 7 days</button>
        <button className={tab === 'month' ? 'active' : ''} type="button" onClick={() => setTab('month')}>This month</button>
      </div>
      <TaskList tasks={upcoming} />
      {showForm && <TaskForm onClose={() => setShowForm(false)} />}
    </div>
  )
}
