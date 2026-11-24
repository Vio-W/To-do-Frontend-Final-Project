import { useEffect, useState, type FormEvent } from "react";
import { useCategories } from "../hooks/useCategories";
import { useTasks } from "../hooks/useTasks";
import type { Task, TaskPriority } from "../types/task";
import { toDateKey } from "../utils/date";

interface TaskFormProps {
  task?: Task;
  defaultDate?: string;
  defaultCategoryId?: string;
  onClose: () => void;
}

export function TaskForm({
  task,
  defaultDate,
  defaultCategoryId,
  onClose,
}: TaskFormProps) {
  const { categories } = useCategories();
  const { addTask, updateTask, deleteTask } = useTasks();
  const [title, setTitle] = useState(task?.title ?? "");
  const [categoryId, setCategoryId] = useState(
    task?.categoryId ?? defaultCategoryId ?? categories[0]?.id ?? "",
  );
  const [priority, setPriority] = useState<TaskPriority>(
    task?.priority ?? "medium",
  );
  const [dueDate, setDueDate] = useState(
    task ? task.dueDate ?? "" : defaultDate ?? toDateKey(new Date()),
  );
  const [dueTime, setDueTime] = useState(task?.dueTime ?? "");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) return;

    const changes = {
      title: title.trim(),
      categoryId: categoryId || null,
      priority,
      dueDate: dueDate || null,
      dueTime: dueTime || undefined,
    };

    if (task) updateTask(task.id, changes);
    else addTask(changes);
    onClose();
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <form className="task-form" onSubmit={handleSubmit}>
        <div className="modal-heading">
          <h2>{task ? 'Edit task' : 'New task'}</h2>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close">×</button>
        </div>
        <label>
          Task name
          <input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What needs to be done?" />
        </label>
        <div className="form-grid">
          <label>
            Category
            <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
              {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
          </label>
          <label>
            Priority
            <select value={priority} onChange={(event) => setPriority(event.target.value as TaskPriority)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>
        <div className="form-grid">
          <label>
            Due date
            <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
          </label>
          <label>
            Time
            <input type="time" value={dueTime} onChange={(event) => setDueTime(event.target.value)} />
          </label>
        </div>
        <div className="form-actions">
          {task && (
            <button
              type="button"
              className="button danger"
              onClick={() => {
                if (window.confirm('Delete this task?')) {
                  deleteTask(task.id)
                  onClose()
                }
              }}
            >
              Delete
            </button>
          )}
          <button type="button" className="button secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="button primary">{task ? 'Save' : 'Add task'}</button>
        </div>
      </form>
    </div>
  )
}
