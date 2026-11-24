import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';
import { useTasks } from '../hooks/useTasks';
import { toDateKey } from '../utils/date';
export function TodayPage() {
    const { tasks } = useTasks();
    const [showForm, setShowForm] = useState(false);
    const today = toDateKey(new Date());
    const todayTasks = useMemo(() => tasks.filter((task) => task.dueDate === today), [tasks, today]);
    const completed = todayTasks.filter((task) => task.completed).length;
    const progress = todayTasks.length ? Math.round((completed / todayTasks.length) * 100) : 0;
    return (_jsxs("div", { className: "page", children: [_jsxs("header", { className: "page-header", children: [_jsxs("div", { children: [_jsx("p", { className: "eyebrow", children: "Today" }), _jsx("h1", { children: "My tasks" })] }), _jsx("button", { className: "button primary", type: "button", onClick: () => setShowForm(true), children: "+ Add task" })] }), _jsxs("section", { className: "progress-card", children: [_jsxs("div", { children: [_jsx("p", { children: "Daily progress" }), _jsxs("strong", { children: [completed, " of ", todayTasks.length, " completed"] })] }), _jsx("div", { className: "progress-track", "aria-label": `${progress}% complete`, children: _jsx("div", { style: { width: `${progress}%` } }) }), _jsxs("span", { children: [progress, "%"] })] }), _jsxs("section", { children: [_jsx("h2", { children: "Today's tasks" }), _jsx(TaskList, { tasks: todayTasks })] }), showForm && _jsx(TaskForm, { defaultDate: today, onClose: () => setShowForm(false) })] }));
}
