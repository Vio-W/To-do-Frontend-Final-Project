export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  description?: string;
  categoryId: string | null;
  priority: TaskPriority;
  dueDate: string | null;
  dueTime?: string;
  completed: boolean;
  completedAt?: string;
  createdAt: string;
}

export type NewTask = Omit<Task, "id" | "completed" | "completedAt" | "createdAt">;

export type TaskChanges = Partial<
  Omit<Task, "id" | "completed" | "completedAt" | "createdAt">
>;