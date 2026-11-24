import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';
import { useCategories } from '../hooks/useCategories';
import { useTasks } from '../hooks/useTasks';
export function CategoryDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { categories, deleteCategory: removeCategory } = useCategories();
    const { tasks, clearCategory } = useTasks();
    const [showForm, setShowForm] = useState(false);
    const [priority, setPriority] = useState('all');
    const category = categories.find((item) => item.id === id);
    if (!category)
        return _jsxs("div", { className: "page", children: [_jsx("h1", { children: "Category not found" }), _jsx(Link, { to: "/categories", children: "Back to categories" })] });
    const filtered = tasks.filter((task) => task.categoryId === id &&
        (priority === 'all' || task.priority === priority));
    function deleteCategory() {
        if (!category)
            return;
        if (window.confirm(`Delete ${category.name}?`)) {
            clearCategory(category.id);
            removeCategory(category.id);
            navigate('/categories');
        }
    }
    return (_jsxs("div", { className: "page", children: [_jsxs("header", { className: "page-header", children: [_jsxs("div", { children: [_jsx(Link, { className: "back-link", to: "/categories", children: "\u2039 Categories" }), _jsx("h1", { children: category.name })] }), _jsx("button", { className: "button primary", type: "button", onClick: () => setShowForm(true), children: "+ Add task" })] }), _jsxs("div", { className: "filter-row", children: [_jsxs("label", { children: ["Priority", _jsxs("select", { value: priority, onChange: (event) => setPriority(event.target.value), children: [_jsx("option", { value: "all", children: "All priorities" }), _jsx("option", { value: "high", children: "High" }), _jsx("option", { value: "medium", children: "Medium" }), _jsx("option", { value: "low", children: "Low" })] })] }), _jsx("button", { className: "text-button danger", type: "button", onClick: deleteCategory, children: "Delete category" })] }), _jsx(TaskList, { tasks: filtered }), showForm && _jsx(TaskForm, { defaultCategoryId: category.id, onClose: () => setShowForm(false) })] }));
}
