import { toDateKey } from "./date";
import { createId } from "./id";

/**
 * @typedef {"low" | "medium" | "high"} Priority
 *
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {string} [description]
 * @property {string} categoryId
 * @property {Priority} priority
 * @property {string} dueDate
 * @property {string} [dueTime]
 * @property {boolean} completed
 * @property {string} [completedAt]
 * @property {string} createdAt
 *
 * @typedef {Object} Category
 * @property {string} id
 * @property {string} name
 * @property {string} [description]
 * @property {string} [color]
 *
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {string} [phone]
 *
 * @typedef {Object} Settings
 * @property {boolean} darkMode
 * @property {boolean} notifications
 */

/** @type {Category[]} */
export const seedCategories = [
  {
    id: "work",
    name: "Work",
    description: "Projects and daily work",
    color: "blue",
  },
  {
    id: "personal",
    name: "Personal",
    description: "Time for yourself",
    color: "purple",
  },
  {
    id: "school",
    name: "School",
    description: "Homework and study",
    color: "yellow",
  },
  {
    id: "health",
    name: "Health",
    description: "Build better habits",
    color: "green",
  },
  {
    id: "home",
    name: "Home",
    description: "Life around the house",
    color: "orange",
  },
];

/** @type {Settings} */
export const defaultSettings = {
  darkMode: false,
  notifications: true,
};

/** @type {Task[]} */
export const seedTasks = (() => {
  const now = new Date();
  const today = toDateKey(now);

  return [
    {
      id: createId(),
      title: "Review project notes",
      description: "Check the latest notes and list the next actions.",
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
      description: "",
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
