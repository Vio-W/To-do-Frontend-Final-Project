import type { Category, Settings, Task } from "../types";

export const seedCategories: Category[] = [
  { id: "work", name: "Work", color: "#4f46e5" },
  { id: "personal", name: "Personal", color: "#059669" },
  { id: "study", name: "Study", color: "#d97706" },
];

export const seedTasks: Task[] = [
  {
    id: "seed-1",
    title: "Finish the project README",
    description: "Add the live link after deployment.",
    priority: "high",
    dueDate: "2026-11-27",
    categoryId: "study",
    completed: false,
    createdAt: "2026-11-23T00:00:00.000Z",
  },
  {
    id: "seed-2",
    title: "Plan the week",
    description: "",
    priority: "medium",
    dueDate: null,
    categoryId: "personal",
    completed: false,
    createdAt: "2026-11-23T00:00:00.000Z",
  },
];

export const defaultSettings: Settings = { theme: "light" };