import { useMemo, useState } from 'react'
import { TaskForm } from '../components/TaskForm'
import { TaskList } from '../components/TaskList'
import { useTasks } from '../hooks/useTasks'
import { toDateKey } from '../utils/date'

export function TodayPage() {
  const { tasks } = useTasks()
  const [showForm, setShowForm] = useState(false)
  const today = toDateKey(new Date())
  const todayTasks = useMemo(
    () => tasks.filter((task) => task.dueDate === today),
    [tasks, today],
  )
  const completed = todayTasks.filter((task) => task.completed).length
  const progress = todayTasks.length ? Math.round((completed / todayTasks.length) * 100) : 0

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Today</p>
          <h1>My tasks</h1>
        </div>
        <button className="button primary" type="button" onClick={() => setShowForm(true)}>+ Add task</button>
      </header>
      <section className="progress-card">
        <div>
          <p>Daily progress</p>
          <strong>{completed} of {todayTasks.length} completed</strong>
        </div>
        <div className="progress-track" aria-label={`${progress}% complete`}>
          <div style={{ width: `${progress}%` }} />
        </div>
        <span>{progress}%</span>
      </section>
      <section>
        <h2>Today's tasks</h2>
        <TaskList tasks={todayTasks} />
      </section>
      {showForm && <TaskForm defaultDate={today} onClose={() => setShowForm(false)} />}
    </div>
  )
}
