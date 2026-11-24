# Nudge

Nudge is a mobile-first to-do app built with React, TypeScript, and Vite. Your
day is organized around time views (Today, Upcoming, Completed) plus
categories and a profile with settings. This repository currently contains the
project setup and route placeholders; task management features are not
implemented yet.

## Planned functionality

- Create, edit, delete, and complete tasks
- Priority, due date, category, and description
- Search, filtering (priority, due date, category), and sorting
- Today view with daily progress
- Upcoming view (next 7 days / this month)
- Completed view grouped by day
- Category manager with task counts
- Profile with stats and settings
- Light and dark themes
- Browser persistence with `localStorage`
- Responsive and accessible navigation (bottom tab bar on mobile, sidebar on
  wide screens)

## Tech stack

React 19, TypeScript, Vite, React Router, lucide-react, Vitest, and Testing
Library. Global state uses React Context with `useReducer`.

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

| Route | Page | Description |
|---|---|---|
| `/` | Today | Tasks due today, progress bar, add task |
| `/upcoming` | Upcoming | Tasks due later (Next 7 days / This month) |
| `/completed` | Completed | Finished tasks grouped by day |
| `/categories` | Category | Category list, search, create category |
| `/categories/:id` | Category detail | Tasks in one category |
| `/profile` | Profile | User info, stats, preferences (dark mode, etc.) |
| `*` | Not found | 404 page |

Adding and editing a task happens in a form that opens from any page (a modal
or bottom sheet), not on its own route.

## Project structure

```text
src/
  components/   Shared UI (TaskItem, TaskList, TaskForm, BottomNav, ProgressCard,
                ConfirmDialog, EmptyState)
  context/      TasksContext and SettingsContext
  hooks/        useLocalStorage, useTasks, useSettings
  pages/        Route-level pages (Today, Upcoming, Completed, Category,
                CategoryDetail, Profile, NotFound)
  styles/       Global styles and design tokens (CSS variables)
  test/         Test setup and tests
  types/        Shared TypeScript types (Task, Category, Settings)
  utils/        Date, task filter/sort, and seed-data utilities
```

## Data and persistence

- Tasks, categories, and settings live in React Context and are saved to
  `localStorage` under `todo.tasks`, `todo.categories`, and `todo.settings`.
- Today, Upcoming, Completed, category counts, and Profile stats are derived
  from the single task list, never stored separately.
- Default categories: Work, Personal, Health, Home.

## Deployment

Vercel and Netlify can deploy the app with `npm run build` and `dist` as the
output directory. `vercel.json` and `public/_redirects` provide SPA route
fallbacks. The app has not been deployed yet. Plan: deploy a first version
early, once the Today page works, then redeploy as features land.

## Team

| Member | Responsibility |
|---|---|
| Member A | Setup and deployment, routing, layout shell and bottom nav, types, `TasksContext` and `SettingsContext`, `useLocalStorage`, seed data, filter and sort utilities, reducer tests |
| Member B | Today page, `TaskItem` and `TaskList`, add/edit task form, delete with confirm dialog, Completed page, empty states |
| Member C | Upcoming page, Category and Category detail pages, Profile page, dark mode and theme tokens, global styling, responsive and accessibility polish |

### Suggested workflow

1. Member A merges the foundation first (types, contexts, routing, layout) so
   B and C can build on it.
2. Each member works on their own branch (`feature/...`), pulls `main` often,
   and opens a Pull Request for review.
3. Shared files (`App.tsx`, contexts, types) are changed by Member A, or
   discussed with the team first, to avoid merge conflicts.