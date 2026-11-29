import {
  CalendarDays,
  CircleCheck,
  Grid2X2,
  House,
  UserRound,
} from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const links = [
  { to: "/", label: "Today", icon: House },
  { to: "/upcoming", label: "Upcoming", icon: CalendarDays },
  { to: "/completed", label: "Completed", icon: CircleCheck },
  { to: "/categories", label: "Category", icon: Grid2X2 },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export function Layout() {
  const { user } = useAuth();
  const initial = user?.name?.trim().charAt(0).toUpperCase() || "U";

  return (
    <div className="app-shell min-h-dvh text-ink">
      <aside aria-label="App sidebar" className="desktop-sidebar">
        <div className="desktop-sidebar-heading">
          <Link
            aria-label="Nudge home"
            className="desktop-sidebar-brand"
            to="/"
          >
            <img
              src="/nudge-icon.svg"
              alt=""
              className="size-8 object-contain"
            />
            <span className="text-2xl">Nudge</span>
          </Link>
          <div
            aria-label={`${user?.name || "User"} avatar`}
            className="profile-avatar-small"
            role="img"
          >
            {initial}
          </div>
        </div>
        <nav aria-label="Primary navigation" className="desktop-sidebar-nav">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              end={to === "/"}
              key={to}
              to={to}
              className="desktop-sidebar-link"
            >
              <Icon className="size-5 shrink-0" />

              <span className="text-sm font-medium">{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="desktop-sidebar-account">
          <span>{user?.name || "Your account"}</span>
          {user?.email && <small>{user.email}</small>}
        </div>
      </aside>

      <main
        className="app-main mx-auto min-h-dvh w-full max-w-2xl px-4 pb-28 pt-5 sm:px-6"
        id="main-content"
      >
        <Outlet context={{ initial }} />
      </main>

      <nav
        aria-label="Primary navigation"
        className="mobile-bottom-nav fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] mb-4 left-1/2 z-50 grid w-[calc(100%-4rem)] max-w-md -translate-x-1/2 grid-cols-5 items-center gap-1 rounded-2xl border border-black/10 bg-white/95 p-2 shadow-lg shadow-black/10 backdrop-blur-xl"
      >
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            aria-label={label}
            className={({ isActive }) =>
              isActive
                ? "flex h-14 flex-col items-center justify-center gap-1 rounded-xl bg-primary text-primary-contrast transition-colors"
                : "flex h-14 flex-col items-center justify-center gap-1 rounded-xl text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
            }
            end={to === "/"}
            key={to}
            to={to}
            title={label}
          >
            <Icon
              aria-hidden="true"
              className="size-5 shrink-0"
              strokeWidth={2}
            />
            <span className="text-xs font-medium leading-none">{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default Layout;
