import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useCallback, useEffect, useMemo } from "react";
import { useLocalStorageReducer } from "../hooks/useLocalStorage";
import { createId } from "../utils/id";
import { seedTasks } from "../utils/seedData";

export const TASK_ACTIONS = Object.freeze({
  ADD_TASK: "ADD_TASK",
  EDIT_TASK: "EDIT_TASK",
  DELETE_TASK: "DELETE_TASK",
  TOGGLE_TASK: "TOGGLE_TASK",
  CLEAR_CATEGORY: "CLEAR_CATEGORY",
});

export function tasksReducer(state, action) {
  switch (action.type) {
    case TASK_ACTIONS.ADD_TASK:
      return [
        {
          ...action.task,
          description:
            typeof action.task.description === "string"
              ? action.task.description.slice(0, 200)
              : "",
        },
        ...state,
      ];

    case TASK_ACTIONS.EDIT_TASK:
      return state.map((task) => {
        if (task.id !== action.id) {
          return task;
        }

        const changes = { ...action.changes };
        if (Object.prototype.hasOwnProperty.call(changes, "description")) {
          changes.description =
            typeof changes.description === "string"
              ? changes.description.slice(0, 200)
              : "";
        }
        if (Object.prototype.hasOwnProperty.call(changes, "categoryId")) {
          changes.categoryId = changes.categoryId ?? "";
        }
        if (Object.prototype.hasOwnProperty.call(changes, "dueDate")) {
          changes.dueDate = changes.dueDate ?? "";
        }

        return { ...task, ...changes };
      });

    case TASK_ACTIONS.DELETE_TASK:
      return state.filter((task) => task.id !== action.id);

    case TASK_ACTIONS.TOGGLE_TASK:
      return state.map((task) =>
        task.id === action.id
          ? task.completed
            ? { ...task, completed: false, completedAt: undefined }
            : {
                ...task,
                completed: true,
                completedAt: action.completedAt,
              }
          : task,
      );

    case TASK_ACTIONS.CLEAR_CATEGORY:
      return state.map((task) =>
        task.categoryId === action.categoryId
          ? { ...task, categoryId: "" }
          : task,
      );

    default:
      return state;
  }
}

export const TasksContext = createContext(null);

const LEGACY_SEED_CLEANUP_KEY = "todo.tasks.seed-cleanup.v1";
const legacySeedTaskFields = [
  {
    title: "Review project notes",
    description: "Check the latest notes and list the next actions.",
    categoryId: "work",
    priority: "high",
    dueTime: "09:30",
  },
  {
    title: "Morning walk",
    description: "",
    categoryId: "health",
    priority: "medium",
    dueTime: "08:00",
  },
];

function migrateLegacySeedTasks(tasks) {
  if (!Array.isArray(tasks)) {
    return [];
  }

  let shouldMigrate = true;
  try {
    shouldMigrate =
      window.localStorage.getItem(LEGACY_SEED_CLEANUP_KEY) !== "done";
  } catch {
    shouldMigrate = true;
  }

  if (!shouldMigrate) {
    return tasks;
  }

  return tasks.filter((task) => {
    if (!task || typeof task !== "object") {
      return true;
    }

    return !legacySeedTaskFields.some((seed) =>
      Object.entries(seed).every(([field, value]) => task[field] === value),
    );
  });
}

export function TasksProvider({ children }) {
  const [tasks, dispatch] = useLocalStorageReducer(
    "todo.tasks",
    seedTasks,
    tasksReducer,
    migrateLegacySeedTasks,
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(LEGACY_SEED_CLEANUP_KEY, "done");
    } catch {
      // Storage may be blocked; tasks remain available in memory.
    }
  }, []);

  const getTask = useCallback(
    (id) => tasks.find((task) => task.id === id),
    [tasks],
  );

  const addTask = useCallback(
    (input) => {
      const title = input.title.trim();
      if (!title) {
        throw new Error("Task title cannot be empty");
      }

      const task = {
        ...input,
        title,
        description:
          typeof input.description === "string"
            ? input.description.slice(0, 200)
            : "",
        categoryId: input.categoryId ?? "",
        dueDate: input.dueDate ?? "",
        priority: input.priority ?? "medium",
        id: createId(),
        completed: false,
        createdAt: new Date().toISOString(),
      };

      dispatch({ type: TASK_ACTIONS.ADD_TASK, task });
      return task;
    },
    [dispatch],
  );

  const updateTask = useCallback(
    (id, changes) => {
      dispatch({ type: TASK_ACTIONS.EDIT_TASK, id, changes });
    },
    [dispatch],
  );

  const deleteTask = useCallback(
    (id) => {
      dispatch({ type: TASK_ACTIONS.DELETE_TASK, id });
    },
    [dispatch],
  );

  const toggleTask = useCallback(
    (id) => {
      dispatch({
        type: TASK_ACTIONS.TOGGLE_TASK,
        id,
        completedAt: new Date().toISOString(),
      });
    },
    [dispatch],
  );

  const clearCategory = useCallback(
    (categoryId) => {
      dispatch({ type: TASK_ACTIONS.CLEAR_CATEGORY, categoryId });
    },
    [dispatch],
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

  return _jsx(TasksContext.Provider, { value, children });
}
