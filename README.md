# Nudge

Nudge is a to-do app built with React, TypeScript, and Vite. This
repository currently contains the project setup and route placeholders; task
management features are not implemented yet.

## Planned functionality

- Create, edit, delete, and complete tasks
- Priority, due date, category, and description
- Search, filtering, and sorting
- Dashboard, weekly calendar, category manager, and settings
- Light and dark themes
- Browser persistence with `localStorage`
- Responsive and accessible navigation

## Tech stack

React 19, TypeScript, Vite, React Router, lucide-react, Vitest, and Testing
Library.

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

| Route | Planned page |
|---|---|
| `/` | Dashboard |
| `/tasks` | Task list |
| `/tasks/new` | New task form (`?due=YYYY-MM-DD` supported) |
| `/tasks/:id` | Task detail |
| `/calendar` | Week view |
| `/categories` | Category manager |
| `/settings` | Settings |
| `*` | Not found |

## Project structure

```text
src/
  components/   Shared UI components
  context/      Global React contexts
  hooks/        Reusable React hooks
  pages/        Route-level pages
  styles/       Global and page styles
  test/         Test setup and tests
  types/        Shared TypeScript types
  utils/        Date, task, and seed-data utilities
```

Vercel and Netlify can deploy the app with `npm run build` and `dist` as the
output directory. `vercel.json` and `public/_redirects` provide SPA route
fallbacks. The app has not been deployed yet.

## Team

| Member | Responsibility |
|---|---|
| Member A | Setup, routing, layout, contexts, `useLocalStorage`, deployment |
| Member B | Task list, filters, task form, task detail, confirm dialog |
| Member C | Dashboard, calendar, categories, settings, theme and styling |
