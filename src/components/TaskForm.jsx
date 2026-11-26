import { useEffect, useState } from "react";
import { useCategories } from "../hooks/useCategories";
import { useTasks } from "../hooks/useTasks";
import {
  getMinimumTime,
  isDateTimeInPast,
  toDateKey,
} from "../utils/date";

export function TaskForm({
  task,
  defaultDate,
  defaultCategoryId,
  onClose,
}) {
  const { categories } = useCategories();
  const { addTask, updateTask, deleteTask } = useTasks();
  const [title, setTitle] = useState(task?.title ?? "");
  const [categoryId, setCategoryId] = useState(
    task?.categoryId ?? defaultCategoryId ?? categories[0]?.id ?? "",
  );
  const [priority, setPriority] = useState(task?.priority ?? "medium");
  const [dueDate, setDueDate] = useState(
    task ? (task.dueDate ?? "") : (defaultDate ?? toDateKey(new Date())),
  );
  const [dueTime, setDueTime] = useState(task?.dueTime ?? "");
  const [currentTime, setCurrentTime] = useState(() => new Date());
  const [error, setError] = useState("");

  const todayKey = toDateKey(currentTime);
  const minTime = getMinimumTime(dueDate, currentTime);
  const unchangedPastDateTime =
    task &&
    dueDate === task.dueDate &&
    dueTime === (task.dueTime ?? "") &&
    isDateTimeInPast(dueDate, dueTime, currentTime);

  useEffect(() => {
    const timerId = window.setInterval(() => setCurrentTime(new Date()), 10000);
    return () => window.clearInterval(timerId);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Enter a task name.");
      return;
    }

    if (
      isDateTimeInPast(dueDate, dueTime, currentTime) &&
      !unchangedPastDateTime
    ) {
      setError(
        dueDate < todayKey
          ? "Choose today or a future date."
          : "Choose the current time or a later time.",
      );
      return;
    }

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

  function handleDelete() {
    if (window.confirm("Delete this task?")) {
      deleteTask(task.id);
      onClose();
    }
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <form className="task-form" noValidate onSubmit={handleSubmit}>
        <div className="modal-heading">
          <h2>{task ? "Edit task" : "New task"}</h2>
          <button
            aria-label="Close"
            className="icon-button"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
        </div>

        <label>
          Task name
          <input
            autoFocus
            onChange={(event) => setTitle(event.target.value)}
            placeholder="What needs to be done?"
            required
            value={title}
          />
        </label>

        <div className="form-grid">
          <label>
            Category
            <select
              onChange={(event) => setCategoryId(event.target.value)}
              value={categoryId}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Priority
            <select
              onChange={(event) => setPriority(event.target.value)}
              value={priority}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>

        <div className="form-grid">
          <label>
            Due date
            <input
              min={
                task && dueDate && dueDate < todayKey ? undefined : todayKey
              }
              onChange={(event) => setDueDate(event.target.value)}
              type="date"
              value={dueDate}
            />
          </label>
          <label>
            Time
            <input
              min={unchangedPastDateTime ? undefined : minTime || undefined}
              onChange={(event) => setDueTime(event.target.value)}
              type="time"
              value={dueTime}
            />
          </label>
        </div>

        {error && (
          <p aria-live="polite" className="auth-error" role="alert">
            {error}
          </p>
        )}

        <div className="form-actions">
          {task && (
            <button
              className="button danger"
              onClick={handleDelete}
              type="button"
            >
              Delete
            </button>
          )}
          <button
            className="button secondary"
            onClick={onClose}
            type="button"
          >
            Cancel
          </button>
          <button className="button primary" type="submit">
            {task ? "Save" : "Add task"}
          </button>
        </div>
      </form>
    </div>
  );
}
