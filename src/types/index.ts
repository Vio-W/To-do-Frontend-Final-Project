export type Priority = "low" | "medium" | "high";

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string | null; // "YYYY-MM-DD"
  categoryId: string | null;
  completed: boolean;
  createdAt: string; // ISO date string
}
export type NewTask = Omit<Task, "id" | "createdAt" | "completed">;
export type TaskChanges = Partial<Omit<Task, "id" | "createdAt">>;

export type Theme = "light" | "dark";

export interface Settings {
  theme: Theme;
}