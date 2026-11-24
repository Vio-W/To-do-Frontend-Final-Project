import { toDateKey } from "./date";
import { createId } from "./id";
export const seedCategories = [
    { id: "work", name: "Work", color: "blue" },
    { id: "personal", name: "Personal", color: "purple" },
    { id: "health", name: "Health", color: "green" },
    { id: "home", name: "Home", color: "orange" },
];
export const defaultSettings = {
    theme: "light",
    darkMode: false,
    notifications: true,
};
export const seedTasks = (() => {
    const now = new Date();
    const today = toDateKey(now);
    return [
        {
            id: createId(),
            title: "Review project notes",
            categoryId: "work",
            priority: "high",
            dueDate: today,
            dueTime: "09:30",
            completed: false,
            createdAt: now.toISOString(),
        },
        {
            id: createId(),
            title: "Morning walk",
            categoryId: "health",
            priority: "medium",
            dueDate: today,
            dueTime: "08:00",
            completed: true,
            completedAt: now.toISOString(),
            createdAt: now.toISOString(),
        },
    ];
})();
