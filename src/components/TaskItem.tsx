import { useState } from "react";
import { useCategories } from "../hooks/useCategories";
import { useTasks } from "../hooks/useTasks";
import type { Task } from "../types/task";
import { formatDate } from "../utils/date";
import { TaskForm } from "./TaskForm";

export function TaskItem({ task }: { task: Task }) {
  const { categories } = useCategories();
  const { toggleTask } = useTasks();
  const [editing, setEditing] = useState(false);
  const category = categories.find((item) => item.id === task.categoryId);

  return (
    <>
      <article className={`task-row ${task.completed ? 'completed' : ''}`}>
        <input
          className="task-check"
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          aria-label={task.completed ? `Mark ${task.title} active` : `Complete ${task.title}`}
        />
        <button className="task-main" type="button" onClick={() => setEditing(true)}>
          <strong>{task.title}</strong>
          <span>
            {category?.name ?? 'No category'} · {formatDate(task.dueDate, { month: 'short', day: 'numeric' })}
            {task.dueTime ? ` · ${task.dueTime}` : ''}
          </span>
        </button>
        <span className={`priority priority-${task.priority}`}>{task.priority}</span>
      </article>
      {editing && <TaskForm task={task} onClose={() => setEditing(false)} />}
    </>
  )
}
