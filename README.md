# Nudge

Nudge is a mobile-first task manager built with React, TypeScript, and Vite.
It includes Today, Upcoming, Completed, Categories, and Profile views, with
tasks and preferences persisted in the browser.

## Features

- Add, edit, delete, and complete tasks
- Set task priority, category, due date, and time
- View today's progress and upcoming tasks
- Browse completed tasks grouped by completion date
- Create and search categories, with active task counts
- View task and category stats
- Toggle dark mode and notification preference
- Responsive sidebar and mobile bottom navigation

## Tech stack

React 19, TypeScript, Vite, React Router, Vitest, and Testing Library.
Application state is managed by React Context and persisted with `localStorage`.
The CSS in `src/styles/` is a small starter theme; Tailwind CSS is not installed
or configured, so it can be added later without replacing an existing Tailwind
setup.

## Getting started

Requires Node.js 20 or newer.

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

## Routes

| Route | Page |
|---|---|
| `/` | Today |
| `/upcoming` | Upcoming |
| `/completed` | Completed |
| `/categories` | Category list |
| `/categories/:id` | Category detail |
| `/profile` | Profile and preferences |
| `*` | Not found |

Tasks can be added from Today, Upcoming, or a category. Select a task to edit or
delete it.

## Project structure

```text
src/
  components/   Shared layout, task form, task item, and task list
  context/      Task, category, and settings providers
  hooks/        Context hooks and localStorage persistence
  pages/        Route-level views
  styles/       Starter design tokens and component styles
  test/         Vitest setup and tests
  types/        Shared task, category, and settings types
  utils/        Date helpers, IDs, and seed data
```

## Data and persistence

Tasks, categories, and settings are stored under `todo.tasks`,
`todo.categories`, and `todo.settings` in `localStorage`. View statistics and
category task counts are derived from the stored task list.

## Deployment

Build with `npm run build`; the production output is in `dist`. `vercel.json`
and `public/_redirects` provide SPA route fallbacks for common hosts.