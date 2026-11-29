import { useMemo, useState } from "react";
import { TaskForm } from "../components/TaskForm";
import { TaskItem } from "../components/TaskItem";
import { useTasks } from "../hooks/useTasks";
import { addDays, toDateKey } from "../utils/date";
import { Calendar } from "@/components/ui/calendar";
import { Link, useOutletContext } from "react-router-dom";

const shortDateFormatter = new Intl.DateTimeFormat(undefined, {
  month: "short",
  day: "numeric",
});
const fullDateFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: "long",
  month: "long",
  day: "numeric",
});
const weekdayFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: "long",
});

function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function getDayLabel(dateKey, todayKey, tomorrowKey) {
  if (dateKey === todayKey) return "Today";
  if (dateKey === tomorrowKey) return "Tomorrow";
  return weekdayFormatter.format(parseDateKey(dateKey));
}

export function UpcomingPage() {
  const { initial } = useOutletContext();
  const { tasks } = useTasks();
  const [range, setRange] = useState("week");
  const [today] = useState(() => new Date());
  const todayKey = toDateKey(today);
  const tomorrowKey = toDateKey(addDays(today, 1));

  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [dateFilter, setDateFilter] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const nextWeekEnd = toDateKey(addDays(today, 6));
  const nextMonthStart = toDateKey(
    new Date(today.getFullYear(), today.getMonth() + 1, 1),
  );
  const nextMonthEnd = toDateKey(
    new Date(today.getFullYear(), today.getMonth() + 2, 0),
  );

  const upcomingTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        if (task.completed || !task.dueDate) return false;
        if (dateFilter) return task.dueDate === selectedDate;
        if (range === "week") {
          return task.dueDate >= todayKey && task.dueDate <= nextWeekEnd;
        }
        return task.dueDate >= nextMonthStart && task.dueDate <= nextMonthEnd;
      })
      .sort((a, b) => {
        const dateOrder = a.dueDate.localeCompare(b.dueDate);
        if (dateOrder !== 0) return dateOrder;
        return (a.dueTime || "").localeCompare(b.dueTime || "");
      });
  }, [
    tasks,
    range,
    todayKey,
    nextWeekEnd,
    nextMonthStart,
    nextMonthEnd,
    dateFilter,
    selectedDate,
  ]);

  const taskDates = useMemo(
    () =>
      new Set(
        tasks
          .filter((task) => !task.completed && task.dueDate)
          .map((task) => task.dueDate),
      ),
    [tasks],
  );

  const tasksByDate = useMemo(
    () =>
      upcomingTasks.reduce((groups, task) => {
        if (!groups.has(task.dueDate)) groups.set(task.dueDate, []);
        groups.get(task.dueDate).push(task);
        return groups;
      }, new Map()),
    [upcomingTasks],
  );

  const selectRange = (nextRange) => {
    setRange(nextRange);
    setDateFilter(false);
  };

  const taskCount = `${upcomingTasks.length} ${
    upcomingTasks.length === 1 ? "task" : "tasks"
  }`;

  return (
    <div className="upc">
      <header className="upc-header">
        <h1 className="app-page-title">Plan a little ahead</h1>

        <Link
          to="/profile"
          aria-label="Go to profile"
          className="profile-avatar-small"
        >
          {initial}
        </Link>
      </header>

      <section aria-label="Choose a date" className="upc-card">
        <div className="upc-card-head">
          <h2 className="upc-card-title">Calendar</h2>
          <span className="upc-pill">
            {taskDates.size} active {taskDates.size === 1 ? "day" : "days"}
          </span>
        </div>

        <Calendar
          mode="single"
          selected={parseDateKey(selectedDate)}
          onSelect={(date) => {
            if (date) {
              setSelectedDate(toDateKey(date));
              setDateFilter(true);
            }
          }}
          className="upc-picker"
          captionLayout="dropdown"
          modifiers={{ hasTasks: [...taskDates].map(parseDateKey) }}
          modifiersClassNames={{ hasTasks: "has-tasks" }}
        />
      </section>

      <div className="upc-content">
        <section aria-label="Add a task" className="upc-add">
          <div>
            <h2>Add a task</h2>
            <p>For {fullDateFormatter.format(parseDateKey(selectedDate))}</p>
          </div>
          <button
            className="upc-btn"
            onClick={() => setShowForm(true)}
            type="button"
          >
            + Add task
          </button>
        </section>

        <div className="upc-controls">
          <div
            aria-label="Upcoming task range"
            className="upc-segment"
            role="group"
          >
            <button
              aria-pressed={!dateFilter && range === "week"}
              onClick={() => selectRange("week")}
              type="button"
            >
              Next 7 days
            </button>
            <button
              aria-pressed={!dateFilter && range === "month"}
              onClick={() => selectRange("month")}
              type="button"
            >
              Next month
            </button>
          </div>

          <div className="upc-meta">
            {dateFilter && (
              <button
                aria-label="Clear date filter"
                className="upc-filter"
                onClick={() => setDateFilter(false)}
                type="button"
              >
                {shortDateFormatter.format(parseDateKey(selectedDate))}
                <span aria-hidden="true" className="upc-filter-x">
                  ×
                </span>
              </button>
            )}
            <span>{taskCount}</span>
          </div>
        </div>

        {upcomingTasks.length === 0 ? (
          <div className="upc-empty">
            <span aria-hidden="true" className="upc-empty-icon">
              ✓
            </span>
            <h3>Nothing scheduled</h3>
            <p>
              {dateFilter
                ? "There are no tasks on this date."
                : range === "week"
                  ? "You have nothing planned for the next 7 days."
                  : "You have nothing planned for next month."}
            </p>
          </div>
        ) : (
          <div className="upc-groups">
            {[...tasksByDate.entries()].map(([dateKey, dateTasks]) => (
              <section
                aria-label={getDayLabel(dateKey, todayKey, tomorrowKey)}
                key={dateKey}
              >
                <header className="upc-day-head">
                  <h2>{getDayLabel(dateKey, todayKey, tomorrowKey)}</h2>
                  <time dateTime={dateKey}>
                    {shortDateFormatter.format(parseDateKey(dateKey))}
                  </time>
                </header>

                <div className="task-list">
                  {dateTasks.map((task) => (
                    <TaskItem key={task.id} task={task} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      <button
        className="upc-btn upc-add-mobile mb-10"
        onClick={() => setShowForm(true)}
        type="button"
      >
        + Add task
      </button>

      {showForm && (
        <TaskForm
          defaultDate={selectedDate}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
