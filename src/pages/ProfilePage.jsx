import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useSettings } from '../hooks/useSettings';
import { useCategories } from '../hooks/useCategories';
import { useTasks } from '../hooks/useTasks';
export function ProfilePage() {
    const { tasks } = useTasks();
    const { categories } = useCategories();
    const { settings, toggleDarkMode, toggleNotifications } = useSettings();
    const now = new Date();
    const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const doneThisMonth = tasks.filter((task) => task.completed && task.completedAt?.startsWith(month)).length;
    const active = tasks.filter((task) => !task.completed).length;
    return (_jsxs("div", { className: "page", children: [_jsx("header", { className: "page-header", children: _jsxs("div", { children: [_jsx("p", { className: "eyebrow", children: "Your account" }), _jsx("h1", { children: "Profile" })] }) }), _jsxs("section", { className: "profile-card", children: [_jsx("div", { className: "avatar", children: "U" }), _jsxs("div", { children: [_jsx("strong", { children: "My workspace" }), _jsx("p", { children: "Personal productivity" })] })] }), _jsxs("section", { className: "stats-grid", children: [_jsxs("article", { children: [_jsx("strong", { children: doneThisMonth }), _jsx("span", { children: "Done this month" })] }), _jsxs("article", { children: [_jsx("strong", { children: active }), _jsx("span", { children: "Active tasks" })] }), _jsxs("article", { children: [_jsx("strong", { children: categories.length }), _jsx("span", { children: "Categories" })] })] }), _jsxs("section", { className: "settings-card", children: [_jsx("h2", { children: "Preferences" }), _jsxs("label", { className: "toggle-row", children: [_jsxs("span", { children: [_jsx("strong", { children: "Dark mode" }), _jsx("small", { children: "Use a darker interface" })] }), _jsx("input", { type: "checkbox", checked: settings.darkMode, onChange: toggleDarkMode })] }), _jsxs("label", { className: "toggle-row", children: [_jsxs("span", { children: [_jsx("strong", { children: "Notifications" }), _jsx("small", { children: "Show task reminders" })] }), _jsx("input", { type: "checkbox", checked: settings.notifications, onChange: toggleNotifications })] })] })] }));
}
