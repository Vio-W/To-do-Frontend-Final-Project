import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { useCategories } from "../hooks/useCategories";
import { useTasks } from "../hooks/useTasks";
import { formatDate } from "../utils/date";
import { TaskForm } from "./TaskForm";
export function TaskItem({ task }) {
    const { categories } = useCategories();
    const { toggleTask } = useTasks();
    const [editing, setEditing] = useState(false);
    const category = categories.find((item) => item.id === task.categoryId);
    return (_jsxs(_Fragment, { children: [_jsxs("article", { className: `task-row ${task.completed ? 'completed' : ''}`, children: [_jsx("input", { className: "task-check", type: "checkbox", checked: task.completed, onChange: () => toggleTask(task.id), "aria-label": task.completed ? `Mark ${task.title} active` : `Complete ${task.title}` }), _jsxs("button", { className: "task-main", type: "button", onClick: () => setEditing(true), children: [_jsx("strong", { children: task.title }), _jsxs("span", { children: [category?.name ?? 'No category', " \u00B7 ", formatDate(task.dueDate, { month: 'short', day: 'numeric' }), task.dueTime ? ` · ${task.dueTime}` : ''] })] }), _jsx("span", { className: `priority priority-${task.priority}`, children: task.priority })] }), editing && _jsx(TaskForm, { task: task, onClose: () => setEditing(false) })] }));
}
