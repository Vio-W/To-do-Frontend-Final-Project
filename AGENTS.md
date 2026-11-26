# AGENTS.md

Guidance for AI coding agents working on this repository (Nudge).

## Project overview

Nudge is a frontend-only, mobile-first to-do app. Users sign in with a **fake demo login**, then create, edit, delete, and complete tasks, and organize them by category, priority, and due date. All data is saved in the browser (`localStorage`), so it persists between sessions. There is no backend. The app is deployed live (Vercel or Netlify).

The Figma design is the source of truth for layout and screens. The design is currently black and white, and **colors will change later**, so never hard-code colors.

## Tech stack

- React 19 + **JavaScript (JSX)** on Vite. The project was converted from TypeScript; do not add TypeScript back.
- React Router
- React Context + `useReducer` for global state
- `useState` and `useEffect` for local state and side effects
- Tailwind CSS v4 for styling (theme tokens in `src/styles/global.css`)
- lucide-react for icons
- Vitest + Testing Library for tests
- `localStorage` for persistence

Do not add other libraries (UI kits, calendar or chart packages, form libraries) unless asked. The calendar and weekly chart are built by hand.

## Assignment requirements (must all be met)

1. At least **5 distinct routed pages**.
2. **React Context** for global state.
3. Effective use of **`useState`** and **`useEffect`**.
4. **Browser-level persistence** so data survives refresh and new sessions.
5. **Deployed live** on the internet.
6. At least **90% of planned functionality** working.
7. **Responsive**, user-friendly UI with intuitive navigation.

Deliverables: public URL, repo with clear README, and a 1-2 page report on the approach, challenges, and how context and hooks are used.

## Routes

| Route | Page | Notes |
|---|---|---|
| `/login` | Log in | Public, no bottom nav |
| `/signup` | Sign up | Public, no bottom nav |
| `/` | Today | Protected |
| `/upcoming` | Upcoming | Protected |
| `/completed` | Completed | Protected |
| `/categories` | Category | Protected |
| `/categories/:id` | Category detail | Protected, tasks in one category |
| `/tasks/new` | New Task | Protected, full page, no bottom nav needed |
| `/tasks/:id/edit` | Edit Task | Protected, same form as New Task |
| `/profile` | Profile | Protected |
| `*` | Not found | 404 |

- Protected routes redirect to `/login` when no user is signed in. Login and signup redirect to `/` when a user is signed in.
- The bottom nav shows five tabs: Home, Upcoming, Completed, Category, Profile.
- "App settings" and "Help & support" rows on Profile may be non-functional or simple static pages (`/settings`, `/help`). They must never break the app.

## Screens (from the design)

- **Log in:** email, password with show/hide, "Forgot password?" (non-functional, show a demo message), "Log in" button, link to Sign up. Google and Apple buttons are **demo only** (disabled or a "demo only" message).
- **Sign up:** full name, phone number with country code (+855 default), email, password with show/hide, terms checkbox, "Create account". No confirm-password field. Social buttons are demo only.
- **Today:** greeting with the user's name and avatar initial, "Up next" hero card with a circular progress ring (done / total today), "To do" list with remaining count, "Add task" button.
- **Upcoming:** month calendar with month and year dropdowns, markers on days that have tasks, tapping a date filters the list below. Toggle: "Next 7 days" / "Next month". Tasks grouped by day.
- **Completed:** card with "N tasks done this week" and a bar chart by weekday, then completed tasks grouped under Today, Yesterday, and earlier days.
- **Category:** search, two-column grid of category cards (task count, name, description), "Add category" button. Tapping a card opens `/categories/:id`.
- **Profile:** avatar initial, name, email, "Edit profile", stats (done this month, active tasks, categories), Dark mode toggle, Notifications row, App settings, Help & support, red "Sign out".
- **New Task / Edit Task:** back arrow, title, description (max 200 characters with counter), inline calendar date picker, time picker (hour, minute, AM/PM). **The design omits category and priority, but the assignment needs them, so add a category select and a priority select to this form.** Edit mode also shows a Delete button with a confirm dialog.

Every protected page shows the user's avatar initial in the header.

## Data model (JSDoc shapes)

```js
/**
 * @typedef {'low'|'medium'|'high'} Priority
 *
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {string} [description]   // max 200 chars
 * @property {string} categoryId
 * @property {Priority} priority
 * @property {string} dueDate         // ISO date "2026-11-23"
 * @property {string} [dueTime]       // "10:00" (24h internally)
 * @property {boolean} completed
 * @property {string} [completedAt]   // ISO timestamp
 * @property {string} createdAt
 *
 * @typedef {Object} Category
 * @property {string} id
 * @property {string} name
 * @property {string} [description]
 * @property {string} [color]         // optional, unused by the current design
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
```

Seed categories: Work ("Projects and daily work"), Personal ("Time for yourself"), School ("Homework and study"), Health ("Build better habits"), Home ("Life around the house").

## State management

Four contexts, each with its own provider and a hook that throws if used outside the provider:

| Context | Hook | Holds |
|---|---|---|
| `SettingsContext` | `useSettings()` | `settings`, `toggleDarkMode`, `toggleNotifications` |
| `AuthContext` | `useAuth()` | `user`, `signUp`, `signIn`, `signOut`, `updateProfile` |
| `CategoriesContext` | `useCategories()` | `categories`, `getCategory`, `addCategory`, `updateCategory`, `deleteCategory` |
| `TasksContext` | `useTasks()` | `tasks`, add, edit, delete, toggle (reducer with action types `ADD_TASK`, `EDIT_TASK`, `DELETE_TASK`, `TOGGLE_TASK`) |

- Provider order in `main.jsx`: `SettingsProvider` > `AuthProvider` > `CategoriesProvider` > `TasksProvider` > `App`.
- Pages never call `useContext` directly; they use the hooks.
- Tasks and categories are shared across accounts (not per user).
- **Derive, don't duplicate.** Compute these from the single task list, never store them:
  - Today and Upcoming lists, Completed grouping
  - **Up next:** earliest incomplete task due today
  - **Progress ring:** completed today / total due today
  - **Weekly chart:** tasks completed per weekday this week
  - **Calendar markers:** dates that have tasks
  - Category counts and Profile stats
- Deleting a category that still has tasks is blocked (show a message). Do not leave tasks pointing at a missing category.

## Fake authentication (demo only)

- Accounts live in `localStorage` under `todo.accounts`, the signed-in user under `todo.user`. Passwords are plain text. Add a code comment saying this is insecure and for demo purposes only.
- `signUp` and `signIn` return `{ ok: true }` or `{ ok: false, error }` (email already registered, wrong email or password).
- Validation: required fields, valid email format, password at least 6 characters, terms checked on signup. Show inline errors with `aria-live`.
- `ProtectedRoute` component wraps all protected routes.
- "Sign out" asks for confirmation, then clears the user and goes to `/login`.

## Persistence

- Reusable `useLocalStorage(key, initialValue)` hook. Load on startup, save on change. Wrap `JSON.parse` in try/catch and fall back to defaults.
- Keys: `todo.tasks`, `todo.categories`, `todo.settings`, `todo.user`, `todo.accounts`.
- Dark mode: a `useEffect` in `SettingsContext` sets `document.documentElement.dataset.theme` to `"dark"` or `"light"`.

## Project structure

```
src/
  components/   TaskItem, TaskList, BottomNav, Layout, ProtectedRoute, ProgressRing,
                Calendar, WeekChart, ConfirmDialog, EmptyState, CategoryCard
  context/      SettingsContext, AuthContext, CategoriesContext, TasksContext
  hooks/        useLocalStorage, useSettings, useAuth, useCategories, useTasks
  pages/        LoginPage, SignupPage, TodayPage, UpcomingPage, CompletedPage,
                CategoryPage, CategoryDetailPage, TaskFormPage, ProfilePage, NotFoundPage
  styles/       global.css (Tailwind import and theme tokens)
  test/         Test setup and tests
  utils/        date helpers, filters, id generation, seed data
  App.jsx       routes
  main.jsx      providers
```

## Styling rules (Tailwind)

- Use **semantic theme tokens** defined in `@theme` (for example `bg-surface`, `text-ink`, `bg-primary`, `text-muted`). Never use `bg-black`, `text-gray-500`, or arbitrary values like `bg-[#111]` for colors.
- Dark mode uses the `dark:` variant bound to `[data-theme="dark"]` (custom variant in `global.css`).
- Mobile-first: write base classes for phones, then `md:` and `lg:` for wider screens. On wide screens, center the app or switch the bottom nav to a sidebar.
- The bottom nav is a floating pill with icons, and a label only on the active tab.
- Remove a page's old CSS when you restyle it. No leftover plain CSS fighting Tailwind.

## Coding conventions

- Function components and hooks only. One component per file, PascalCase file names (`.jsx`), hooks and utils in camelCase (`.js`).
- Keep components small. Extract repeated UI.
- Every `useEffect` has a correct dependency array and a cleanup function when needed.
- Accessible controls: real `<button>`s, labels on inputs, `aria-label` on icon-only buttons, visible focus states, a checkbox for completion, keyboard-usable calendar.
- Handle empty states, and confirm before destructive actions (delete task, delete category, sign out).
- Handle dates in local time carefully. Store `dueDate` as `YYYY-MM-DD` and avoid timezone bugs from `new Date("YYYY-MM-DD")`.

## Build order

1. Tailwind setup and theme tokens (own branch, merged first)
2. Seed data, `useLocalStorage`, and the four contexts
3. Router, `Layout`, bottom nav, `ProtectedRoute`, placeholder pages
4. Today page
5. New/Edit Task page, plus delete
6. Upcoming (calendar)
7. Completed (weekly chart)
8. Category and Category detail
9. Profile and dark mode
10. Login and Signup
11. Filters and search (priority, due date, category)
12. Responsive and accessibility polish
13. Deploy a first version early (after step 4), then redeploy as features land

## Team and workflow

| Member | Responsibility |
|---|---|
| Member A | Tailwind setup, routing, layout and bottom nav, `ProtectedRoute`, all four contexts, `useLocalStorage`, seed data, date and filter utilities, deployment |
| Member B | Today page, `TaskItem` and `TaskList`, New/Edit Task page, delete with confirm, Completed page and weekly chart |
| Member C | Upcoming page and calendar, Category and Category detail pages, Profile page, Login and Signup pages, dark mode and theme tokens, responsive polish |

- Branch names: `type/short-description` in lowercase with hyphens (`feature/today-page`, `fix/date-grouping`, `chore/setup-tailwind`, `docs/update-readme`).
- Start each task with `git switch main`, `git pull`, `git switch -c feature/...`. Commit small and often. Open a PR into `main`, get a review, merge, then pull `main` and delete the branch.
- Commit messages: `type: short imperative description` (`feat: add Calendar component`, `fix: prevent deleting category with tasks`).
- Shared files (`App.jsx`, `main.jsx`, contexts) are changed by Member A, or discussed with the team first.

## Deployment

- Build with `npm run build`; output is `dist/`.
- SPA fallbacks: `vercel.json` (rewrite to `/`) and `public/_redirects` (`/* /index.html 200`).
- Test deep links and refresh on the live URL (for example `/upcoming`).

## Commands

```
npm install
npm run dev       # start dev server
npm test          # run Vitest
npm run build     # production build
npm run lint      # lint
npm run preview   # preview production build locally
```

## Working with the developer

- Developer is a third-year CS student, comfortable with React basics, Context, and `useReducer`.
- Keep answers concise and direct, with plain-English explanations alongside code.
- Prefer complete, copy-pasteable files over partial diffs.
- Work iteratively: build one piece, let the developer test it, then continue.
- When introducing a new concept, explain it step by step rather than dropping a large block of code.
- Do not add features, libraries, or restructure folders beyond what is asked.

## Definition of done

- All screens in the design exist, are reachable, and work on refresh when deployed.
- Sign up, log in, and sign out work (fake auth), and protected routes redirect correctly.
- Create, edit, delete, and complete tasks work and survive a page reload.
- Filtering by category, priority, and due date works, and search works.
- Up next, progress ring, calendar markers, and weekly chart reflect real data.
- Dark mode persists.
- No console errors; `npm run lint`, `npm test`, and `npm run build` pass.
- Looks and works well at mobile and desktop widths.
- Live URL works.