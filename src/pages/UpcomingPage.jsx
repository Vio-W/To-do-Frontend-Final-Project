import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';
import { useTasks } from '../hooks/useTasks';
import { addDays, toDateKey } from '../utils/date';
export function UpcomingPage() {
    const { tasks } = useTasks();
    const [tab, setTab] = useState('week');
    const [showForm, setShowForm] = useState(false);
    const today = new Date();
    const todayKey = toDateKey(today);
    const upcoming = useMemo(() => tasks.filter((task) => {
        if (task.completed || !task.dueDate || task.dueDate <= todayKey)
            return false;
        if (tab === 'week') {
            return task.dueDate <= toDateKey(addDays(today, 7));
        }
        return (task.dueDate.slice(0, 7) === todayKey.slice(0, 7));
    }), [tasks, tab, todayKey, today]);
    return (_jsxs("div", { className: "page", children: [_jsxs("header", { className: "page-header", children: [_jsxs("div", { children: [_jsx("p", { className: "eyebrow", children: "Plan ahead" }), _jsx("h1", { children: "Upcoming" })] }), _jsx("button", { className: "button primary", type: "button", onClick: () => setShowForm(true), children: "+ Add task" })] }), _jsxs("div", { className: "tabs", role: "tablist", children: [_jsx("button", { className: tab === 'week' ? 'active' : '', type: "button", onClick: () => setTab('week'), children: "Next 7 days" }), _jsx("button", { className: tab === 'month' ? 'active' : '', type: "button", onClick: () => setTab('month'), children: "This month" })] }), _jsx(TaskList, { tasks: upcoming }), showForm && _jsx(TaskForm, { onClose: () => setShowForm(false) })] }));
}
