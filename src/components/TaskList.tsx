import type { Task } from '../types/task'
import { TaskItem } from './TaskItem'

export function TaskList({ tasks }: { tasks: Task[] }) {
  if (!tasks.length) {
    return (
      <div className="empty-state">
        <span>✓</span>
        <h3>All clear</h3>
        <p>No tasks to show here.</p>
      </div>
    )
  }
  return (
    <div className="task-list">
      {tasks.map((task) => <TaskItem key={task.id} task={task} />)}
    </div>
  )
}
