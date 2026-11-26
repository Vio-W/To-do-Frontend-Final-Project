import { useMemo, useState } from "react";
import { TaskForm } from "../components/TaskForm";
import { TaskList } from "../components/TaskList";
import { useTasks } from "../hooks/useTasks";
import { toDateKey } from "../utils/date";

export function TodayPage() {
  const { tasks } = useTasks();
  const [showForm, setShowForm] = useState(false);
  const today = toDateKey(new Date());
  const todayTasks = useMemo(
    () => tasks.filter((task) => task.dueDate === today),
    [tasks, today],
  );
  const completed = todayTasks.filter((task) => task.completed).length;
  const progress = todayTasks.length
    ? Math.round((completed / todayTasks.length) * 100)
    : 0;

  return (
    <div className="page today-page">
      <header className="page-header">
        <div>
          <p className="subtitle">Today</p>
          <h1 className="title">My tasks</h1>
        </div>
      </header>

      <section
        aria-label="Daily progress"
        className="progress-card today-progress"
      >
        <div>
          <p>Daily progress</p>
          <strong>
            {completed} of {todayTasks.length} completed
          </strong>
        </div>
        <div
          aria-label={`${progress}% complete`}
          className="progress-track"
          role="img"
        >
          <div style={{ width: `${progress}%` }} />
        </div>
        <span>{progress}%</span>
      </section>

      <section aria-labelledby="today-tasks-heading" className="today-tasks">
        <h2 id="today-tasks-heading">Today's tasks</h2>
        <TaskList tasks={todayTasks} />
      </section>

      <button
        className="button primary today-add-button"
        onClick={() => setShowForm(true)}
        type="button"
      >
        + Add task
      </button>
      {showForm && (
        <TaskForm defaultDate={today} onClose={() => setShowForm(false)} />
      )}
    </div>
  );
}
