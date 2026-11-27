import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useTasks } from "../hooks/useTasks";
import { TaskItem } from "../components/TaskItem";
import { addDays, toDateKey } from "../utils/date";
export function CompletedPage() {
  const { tasks } = useTasks();
  const today = toDateKey(new Date());
  const yesterday = toDateKey(addDays(new Date(), -1));
  const completed = tasks.filter((task) => task.completed);
  const completedDateKey = (completedAt) => {
    if (!completedAt) return null;
    const date = new Date(completedAt);
    return Number.isNaN(date.getTime()) ? null : toDateKey(date);
  };
  const groups = [
    {
      label: "Today",
      tasks: completed.filter(
        (task) => completedDateKey(task.completedAt) === today,
      ),
    },
    {
      label: "Yesterday",
      tasks: completed.filter(
        (task) => completedDateKey(task.completedAt) === yesterday,
      ),
    },
    {
      label: "Earlier",
      tasks: completed.filter((task) => {
        const dateKey = completedDateKey(task.completedAt);
        return dateKey !== today && dateKey !== yesterday;
      }),
    },
  ];
  return _jsxs("div", {
    className: "page completed-page",
    children: [
      _jsx("header", {
        className: "page-header",
        children: _jsxs("div", {
          children: [
            // _jsx("p", { className: "eyebrow", children: "Finished" }),
            _jsx("h1", {
              className: "title font-bold",
              children: "Completed Tasks",
            }),
          ],
        }),
      }),
      completed.length === 0
        ? _jsxs("div", {
            className: "empty-state",
            children: [
              _jsx("span", { children: "\u2713" }),
              _jsx("h3", { children: "No completed tasks yet" }),
              _jsx("p", { children: "Finish a task and it will appear here." }),
            ],
          })
        : groups.map(
            (group) =>
              group.tasks.length > 0 &&
              _jsxs(
                "section",
                {
                  className: "completed-group",
                  children: [
                    _jsx("h2", { children: group.label }),
                    _jsx("div", {
                      className: "task-list",
                      children: group.tasks.map((task) =>
                        _jsx(TaskItem, { task: task }, task.id),
                      ),
                    }),
                  ],
                },
                group.label,
              ),
          ),
    ],
  });
}
