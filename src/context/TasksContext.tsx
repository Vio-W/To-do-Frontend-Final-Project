import { createContext, useCallback, useMemo } from "react";
import type { ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { NewTask, Task, TaskChanges } from "../types";
import { createId } from "../utils/id";
import { seedTasks } from "../utils/seedData";

export interface TasksContextValue {
  tasks: Task[];
  getTask: (id: string) => Task | undefined;
  addTask: (input: NewTask) => Task;
  updateTask: (id: string, changes: TaskChanges) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  clearCategory: (categoryId: string) => void;
}

export const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useLocalStorage<Task[]>("todo.tasks", seedTasks);

  const getTask = useCallback(
    (id: string) => tasks.find((task) => task.id === id),
    [tasks],
  );

  const addTask = useCallback(
    (input: NewTask) => {
      const title = input.title.trim();
      if (!title) {
        throw new Error("Task title cannot be empty");
      }

      const task: Task = {
        ...input,
        title,
        id: createId(),
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [task, ...prev]);
      return task;
    },
    [setTasks],
  );

  const updateTask = useCallback(
    (id: string, changes: TaskChanges) => {
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? { ...task, ...changes } : task)),
      );
    },
    [setTasks],
  );

  const deleteTask = useCallback(
    (id: string) => {
      setTasks((prev) => prev.filter((task) => task.id !== id));
    },
    [setTasks],
  );

  const toggleTask = useCallback(
    (id: string) => {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === id
            ? {
                ...task,
                completed: !task.completed,
                completedAt: task.completed
                  ? undefined
                  : new Date().toISOString(),
              }
            : task,
        ),
      );
    },
    [setTasks],
  );

  const clearCategory = useCallback(
    (categoryId: string) => {
      setTasks((prev) =>
        prev.map((task) =>
          task.categoryId === categoryId
            ? { ...task, categoryId: null }
            : task,
        ),
      );
    },
    [setTasks],
  );

  const value = useMemo(
    () => ({
      tasks,
      getTask,
      addTask,
      updateTask,
      deleteTask,
      toggleTask,
      clearCategory,
    }),
    [
      tasks,
      getTask,
      addTask,
      updateTask,
      deleteTask,
      toggleTask,
      clearCategory,
    ],
  );

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
}
