import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { TaskItem } from "../components/TaskItem";
import { useTasks } from "../hooks/useTasks";
import { addDays, toDateKey } from "../utils/date";

const monthFormatter = new Intl.DateTimeFormat(undefined, { month: "long" });
const weekdayFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
});
const dayFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  day: "numeric",
});
const fullDayFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: "long",
  month: "long",
  day: "numeric",
});

function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function getDayLabel(dateKey, todayKey, tomorrowKey) {
  if (dateKey === todayKey) return "Today";
  if (dateKey === tomorrowKey) return "Tomorrow";
  return fullDayFormatter.format(parseDateKey(dateKey));
}

export function UpcomingPage() {
  const { tasks } = useTasks();
  const [range, setRange] = useState("week");
  const [today] = useState(() => new Date());
  const todayKey = toDateKey(today);
  const tomorrowKey = toDateKey(addDays(today, 1));
  const [visibleMonth, setVisibleMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [dateFilter, setDateFilter] = useState(false);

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

  const firstDay = new Date(
    visibleMonth.getFullYear(),
    visibleMonth.getMonth(),
    1,
  );
  const daysInMonth = new Date(
    visibleMonth.getFullYear(),
    visibleMonth.getMonth() + 1,
    0,
  ).getDate();
  const calendarDays = Array.from(
    { length: Math.ceil((firstDay.getDay() + daysInMonth) / 7) * 7 },
    (_, index) => {
      const dayNumber = index - firstDay.getDay() + 1;
      return dayNumber < 1 || dayNumber > daysInMonth ? null : dayNumber;
    },
  );
  const selectedYear = visibleMonth.getFullYear();
  const monthNames = Array.from({ length: 12 }, (_, month) =>
    monthFormatter.format(new Date(2020, month, 1)),
  );
  const years = Array.from(
    { length: 11 },
    (_, index) => today.getFullYear() - 5 + index,
  );
  if (!years.includes(selectedYear)) years.push(selectedYear);
  years.sort((a, b) => a - b);

  const setMonthOffset = (amount) => {
    setVisibleMonth(
      (month) => new Date(month.getFullYear(), month.getMonth() + amount, 1),
    );
  };

  const selectRange = (nextRange) => {
    setRange(nextRange);
    setDateFilter(false);
  };

  return (
    <div className="page upcoming-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Plan a little ahead</p>
          <h1>Upcoming</h1>
        </div>
      </header>

      <section aria-label="Choose a date" className="upcoming-calendar">
        <div className="calendar-toolbar">
          <button
            aria-label="Previous month"
            className="calendar-arrow"
            onClick={() => setMonthOffset(-1)}
            type="button"
          >
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <label className="sr-only" htmlFor="calendar-month">
            Month
          </label>
          <select
            id="calendar-month"
            onChange={(event) =>
              setVisibleMonth(
                new Date(
                  visibleMonth.getFullYear(),
                  Number(event.target.value),
                  1,
                ),
              )
            }
            value={visibleMonth.getMonth()}
          >
            {monthNames.map((name, month) => (
              <option key={name} value={month}>
                {name}
              </option>
            ))}
          </select>
          <label className="sr-only" htmlFor="calendar-year">
            Year
          </label>
          <select
            id="calendar-year"
            onChange={(event) =>
              setVisibleMonth(
                new Date(
                  Number(event.target.value),
                  visibleMonth.getMonth(),
                  1,
                ),
              )
            }
            value={selectedYear}
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          <button
            aria-label="Next month"
            className="calendar-arrow"
            onClick={() => setMonthOffset(1)}
            type="button"
          >
            <ChevronRight aria-hidden="true" size={20} />
          </button>
        </div>

        <div aria-hidden="true" className="calendar-grid calendar-weekdays">
          {Array.from({ length: 7 }, (_, index) => (
            <span key={index}>
              {weekdayFormatter.format(new Date(2020, 5, 7 + index))}
            </span>
          ))}
        </div>
        <div className="calendar-grid calendar-days">
          {calendarDays.map((day, index) => {
            if (day === null) {
              return <span aria-hidden="true" className="calendar-blank" key={index} />;
            }

            const dateKey = toDateKey(
              new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), day),
            );
            const isSelected = dateKey === selectedDate;
            const hasTasks = taskDates.has(dateKey);

            return (
              <button
                aria-label={`${fullDayFormatter.format(parseDateKey(dateKey))}${
                  hasTasks ? ", has tasks" : ""
                }`}
                aria-pressed={isSelected}
                className={`calendar-day${isSelected ? " selected" : ""}${
                  dateKey === todayKey ? " today" : ""
                }${hasTasks ? " has-tasks" : ""}`}
                key={dateKey}
                onClick={() => {
                  setSelectedDate(dateKey);
                  setDateFilter(true);
                }}
                type="button"
              >
                <span>{day}</span>
                {hasTasks && <span aria-hidden="true" className="calendar-marker" />}
              </button>
            );
          })}
        </div>
      </section>

      <div aria-label="Upcoming task range" className="upcoming-range" role="group">
        <button
          aria-pressed={range === "week"}
          className={range === "week" ? "active" : ""}
          onClick={() => selectRange("week")}
          type="button"
        >
          Next 7 days
        </button>
        <button
          aria-pressed={range === "month"}
          className={range === "month" ? "active" : ""}
          onClick={() => selectRange("month")}
          type="button"
        >
          Next month
        </button>
      </div>

      {upcomingTasks.length === 0 ? (
        <div className="empty-state">
          <span aria-hidden="true">✓</span>
          <h3>No upcoming tasks</h3>
          <p>
            {dateFilter
              ? "There are no tasks on this date."
              : range === "week"
                ? "You have nothing planned for the next 7 days."
                : "You have nothing planned for next month."}
          </p>
        </div>
      ) : (
        <div className="upcoming-groups">
          {[...tasksByDate.entries()].map(([dateKey, dateTasks]) => (
            <section aria-label={getDayLabel(dateKey, todayKey, tomorrowKey)} key={dateKey}>
              <header className="upcoming-day-heading">
                <h2>{getDayLabel(dateKey, todayKey, tomorrowKey)}</h2>
                <time dateTime={dateKey}>
                  {dayFormatter.format(parseDateKey(dateKey))}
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
  );
}
