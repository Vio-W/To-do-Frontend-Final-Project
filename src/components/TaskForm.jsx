import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useCategories } from "../hooks/useCategories";
import { useTasks } from "../hooks/useTasks";
import { toDateKey } from "../utils/date";
export function TaskForm({ task, defaultDate, defaultCategoryId, onClose, }) {
    const { categories } = useCategories();
    const { addTask, updateTask, deleteTask } = useTasks();
    const [title, setTitle] = useState(task?.title ?? "");
    const [categoryId, setCategoryId] = useState(task?.categoryId ?? defaultCategoryId ?? categories[0]?.id ?? "");
    const [priority, setPriority] = useState(task?.priority ?? "medium");
    const [dueDate, setDueDate] = useState(task ? task.dueDate ?? "" : defaultDate ?? toDateKey(new Date()));
    const [dueTime, setDueTime] = useState(task?.dueTime ?? "");
    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.key === 'Escape')
                onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [onClose]);
    function handleSubmit(event) {
        event.preventDefault();
        if (!title.trim())
            return;
        const changes = {
            title: title.trim(),
            categoryId: categoryId || null,
            priority,
            dueDate: dueDate || null,
            dueTime: dueTime || undefined,
        };
        if (task)
            updateTask(task.id, changes);
        else
            addTask(changes);
        onClose();
    }
    return (_jsx("div", { className: "modal-backdrop", role: "presentation", onMouseDown: (event) => {
            if (event.target === event.currentTarget)
                onClose();
        }, children: _jsxs("form", { className: "task-form", onSubmit: handleSubmit, children: [_jsxs("div", { className: "modal-heading", children: [_jsx("h2", { children: task ? 'Edit task' : 'New task' }), _jsx("button", { type: "button", className: "icon-button", onClick: onClose, "aria-label": "Close", children: "\u00D7" })] }), _jsxs("label", { children: ["Task name", _jsx("input", { autoFocus: true, value: title, onChange: (event) => setTitle(event.target.value), placeholder: "What needs to be done?" })] }), _jsxs("div", { className: "form-grid", children: [_jsxs("label", { children: ["Category", _jsx("select", { value: categoryId, onChange: (event) => setCategoryId(event.target.value), children: categories.map((category) => _jsx("option", { value: category.id, children: category.name }, category.id)) })] }), _jsxs("label", { children: ["Priority", _jsxs("select", { value: priority, onChange: (event) => setPriority(event.target.value), children: [_jsx("option", { value: "low", children: "Low" }), _jsx("option", { value: "medium", children: "Medium" }), _jsx("option", { value: "high", children: "High" })] })] })] }), _jsxs("div", { className: "form-grid", children: [_jsxs("label", { children: ["Due date", _jsx("input", { type: "date", value: dueDate, onChange: (event) => setDueDate(event.target.value) })] }), _jsxs("label", { children: ["Time", _jsx("input", { type: "time", value: dueTime, onChange: (event) => setDueTime(event.target.value) })] })] }), _jsxs("div", { className: "form-actions", children: [task && (_jsx("button", { type: "button", className: "button danger", onClick: () => {
                                if (window.confirm('Delete this task?')) {
                                    deleteTask(task.id);
                                    onClose();
                                }
                            }, children: "Delete" })), _jsx("button", { type: "button", className: "button secondary", onClick: onClose, children: "Cancel" }), _jsx("button", { type: "submit", className: "button primary", children: task ? 'Save' : 'Add task' })] })] }) }));
}
