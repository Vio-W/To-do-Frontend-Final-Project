import {createContext,useCallback, useContext, useMemo} from "react";
import type { ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { NewTask, Task, TaskChanges } from "../types";
import { createId } from "../utils/id";
import { seedTasks } from "../utils/seedData";

interface TasksContextValue {
  tasks: Task[];
  getTask: (id: string) => Task | undefined;
  addTask: (input: NewTask) => Task;
  updateTask: (id: string, changes: TaskChanges) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  clearCategory: (categoryId: string) => void;
}

const TasksContext = createContext<TasksContextValue | undefined>(undefined);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useLocalStorage<Task[]>("nudge.tasks", seedTasks);

  const getTask = useCallback(
    (id: string) => tasks.find((task) => task.id === id),
    [tasks],
  );

  const addTask = useCallback(
    (input: NewTask) => {
      const task: Task = {
        ...input,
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
          task.id === id ? { ...task, completed: !task.completed } : task,
        ),
      );
    },
    [setTasks],
  );

  const clearCategory = useCallback(
    (categoryId: string) => {
      setTasks((prev) =>
        prev.map((task) =>
          task.categoryId === categoryId ? { ...task, categoryId: null } : task,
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
    [tasks, getTask, addTask, updateTask, deleteTask, toggleTask, clearCategory],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks(): TasksContextValue {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error("useTasks must be used inside a TasksProvider");
  }
  return context;
}