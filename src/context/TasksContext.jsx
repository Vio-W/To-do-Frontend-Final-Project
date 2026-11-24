import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useCallback, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { createId } from "../utils/id";
import { seedTasks } from "../utils/seedData";
export const TasksContext = createContext(null);
export function TasksProvider({ children }) {
    const [tasks, setTasks] = useLocalStorage("todo.tasks", seedTasks);
    const getTask = useCallback((id) => tasks.find((task) => task.id === id), [tasks]);
    const addTask = useCallback((input) => {
        const title = input.title.trim();
        if (!title) {
            throw new Error("Task title cannot be empty");
        }
        const task = {
            ...input,
            title,
            id: createId(),
            completed: false,
            createdAt: new Date().toISOString(),
        };
        setTasks((prev) => [task, ...prev]);
        return task;
    }, [setTasks]);
    const updateTask = useCallback((id, changes) => {
        setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...changes } : task)));
    }, [setTasks]);
    const deleteTask = useCallback((id) => {
        setTasks((prev) => prev.filter((task) => task.id !== id));
    }, [setTasks]);
    const toggleTask = useCallback((id) => {
        setTasks((prev) => prev.map((task) => task.id === id
            ? {
                ...task,
                completed: !task.completed,
                completedAt: task.completed
                    ? undefined
                    : new Date().toISOString(),
            }
            : task));
    }, [setTasks]);
    const clearCategory = useCallback((categoryId) => {
        setTasks((prev) => prev.map((task) => task.categoryId === categoryId
            ? { ...task, categoryId: null }
            : task));
    }, [setTasks]);
    const value = useMemo(() => ({
        tasks,
        getTask,
        addTask,
        updateTask,
        deleteTask,
        toggleTask,
        clearCategory,
    }), [
        tasks,
        getTask,
        addTask,
        updateTask,
        deleteTask,
        toggleTask,
        clearCategory,
    ]);
    return (_jsx(TasksContext.Provider, { value: value, children: children }));
}
