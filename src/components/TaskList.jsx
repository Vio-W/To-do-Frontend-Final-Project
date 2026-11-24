import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { TaskItem } from './TaskItem';
export function TaskList({ tasks }) {
    if (!tasks.length) {
        return (_jsxs("div", { className: "empty-state", children: [_jsx("span", { children: "\u2713" }), _jsx("h3", { children: "All clear" }), _jsx("p", { children: "No tasks to show here." })] }));
    }
    return (_jsx("div", { className: "task-list", children: tasks.map((task) => _jsx(TaskItem, { task: task }, task.id)) }));
}
