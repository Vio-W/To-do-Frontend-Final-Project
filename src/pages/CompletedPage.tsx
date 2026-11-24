import { useTasks } from '../hooks/useTasks'
import { TaskItem } from '../components/TaskItem'
import { addDays, toDateKey } from '../utils/date'

export function CompletedPage() {
  const { tasks } = useTasks()
  const today = toDateKey(new Date())
  const yesterday = toDateKey(addDays(new Date(), -1))
  const completed = tasks.filter((task) => task.completed)
  const completedDateKey = (completedAt?: string) => {
    if (!completedAt) return null
    const date = new Date(completedAt)
    return Number.isNaN(date.getTime()) ? null : toDateKey(date)
  }
  const groups = [
    { label: 'Today', tasks: completed.filter((task) => completedDateKey(task.completedAt) === today) },
    { label: 'Yesterday', tasks: completed.filter((task) => completedDateKey(task.completedAt) === yesterday) },
    { label: 'Earlier', tasks: completed.filter((task) => {
      const dateKey = completedDateKey(task.completedAt)
      return dateKey !== today && dateKey !== yesterday
    }) },
  ]

  return (
    <div className="page">
      <header className="page-header"><div><p className="eyebrow">Finished</p><h1>Completed</h1></div></header>
      {completed.length === 0 ? (
        <div className="empty-state"><span>✓</span><h3>No completed tasks yet</h3><p>Finish a task and it will appear here.</p></div>
      ) : groups.map((group) => group.tasks.length > 0 && (
        <section className="completed-group" key={group.label}>
          <h2>{group.label}</h2>
          <div className="task-list">{group.tasks.map((task) => <TaskItem key={task.id} task={task} />)}</div>
        </section>
      ))}
    </div>
  )
}
