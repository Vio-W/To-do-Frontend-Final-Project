# Nudge

Nudge is a frontend-only, mobile-first task manager built with React, JavaScript,
and Vite. It includes Today, Upcoming, Completed, Categories, and Profile views.
Tasks, categories, preferences, and demo account data are stored in the
browser's `localStorage`; there is no backend.

## Features

- Add, edit, delete, and complete tasks
- Set task priority, category, due date, and time
- View today's progress and upcoming tasks
- Browse completed tasks grouped by completion date
- Create and search categories, with active task counts
- View task and category statistics
- Toggle dark mode and notification preference
- Responsive sidebar and mobile bottom navigation

## Tech stack

React 19, JavaScript, Vite, Tailwind CSS, React Router, Vitest, and Testing Library.
Application state is managed by React Context and persisted with `localStorage`.
Tailwind CSS is integrated with Vite. Existing component styles use Tailwind
utilities through `@apply` in `src/styles/app.css`, and utility classes can be
used directly in JSX.

Authentication is a frontend demo only. Account data, including passwords, is
stored in `localStorage`, so it is not suitable for real accounts or sensitive
data.

The demo passwords are stored as plain text. This is deliberately insecure and
exists only for this demo project.

## Live deployment

Public URL: **[Add the Vercel URL here](https://example.com)**

## Getting started

Requires Node.js 20 or newer.

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

There are currently no test files in the project. `npm test` runs Vitest and
exits successfully when no tests are found.

## Routes

| Route | Page | Access |
|---|---|---|
| `/login` | Log in | Public |
| `/signup` | Create an account | Public |
| `/` | Today | Signed in |
| `/upcoming` | Upcoming | Signed in |
| `/completed` | Completed | Signed in |
| `/categories` | Categories | Signed in |
| `/categories/:id` | Category detail | Signed in |
| `/profile` | Profile and preferences | Signed in |
| `/tasks/new` | Create task | Signed in |
| `/tasks/:id/edit` | Edit task | Signed in |
| `*` | Not found | — |

Tasks can be added from Today, Upcoming, or a category. Select a task to edit
or delete it.

## Project structure

```text
src/
  components/   Shared layout, route guard, task form, task item, and task list
  components/ui/ Shadcn and low-level reusable UI components
  context/      Auth, task, category, and settings providers
  hooks/        Context hooks and localStorage persistence
  pages/        Route-level views, including login and signup
  styles/       Tailwind CSS entry point, design tokens, and component styles
  test/         Vitest setup
  utils/        Date helpers, IDs, and seed data
```

## Data and persistence

Tasks, categories, settings, the current user, and demo accounts are stored in
`localStorage` under `todo.tasks`, `todo.categories`, `todo.settings`,
`todo.user`, and `todo.accounts`. View statistics and category task counts are
derived from the stored task list.

## Deployment

Build with `npm run build`; the production output is in `dist`.
`vercel.json` rewrites all routes to `/`, allowing React Router routes to work
when the page is refreshed.

After deployment, verify:

- The public URL opens successfully
- Direct navigation works on `/upcoming`, `/completed`, `/categories`, and `/profile`
- Refreshing a direct route does not show a 404
- Tasks, categories, settings, and the signed-in demo user persist after refresh
