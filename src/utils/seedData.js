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
export const seedTasks = [];
