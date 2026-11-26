import {
  CalendarDays,
  CircleCheck,
  Grid2X2,
  House,
  UserRound,
} from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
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
  const { pathname } = useLocation();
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
            <span aria-hidden="true" className="brand-mark">
              N
            </span>
            <span>Nudge</span>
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
              <Icon aria-hidden="true" size={19} strokeWidth={2} />
              <span>{label}</span>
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
        <Outlet />
        {pathname !== "/profile" && (
          <div
            aria-label={`${user?.name || "User"} avatar`}
            className="profile-avatar-small layout-avatar"
            role="img"
          >
            {initial}
          </div>
        )}
      </main>

      <nav
        aria-label="Primary navigation"
        className="mobile-bottom-nav fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-50 grid w-[calc(100%-1rem)] max-w-[26rem] -translate-x-1/2 grid-cols-5 items-center gap-1 rounded-full bg-primary p-1.5 text-primary-contrast"
      >
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            aria-label={label}
            className={({ isActive }) =>
              isActive
                ? "flex h-11 w-full min-w-0 items-center justify-center gap-1 rounded-full bg-primary-contrast px-1 text-[0.65rem] font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-contrast"
                : "flex h-11 w-full min-w-0 items-center justify-center rounded-full text-primary-contrast transition-colors hover:bg-primary-contrast hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-contrast"
            }
            end={to === "/"}
            key={to}
            title={label}
            to={to}
          >
            {({ isActive }) => (
              <>
                <Icon aria-hidden="true" size={17} strokeWidth={2} />
                <span className={isActive ? "inline" : "sr-only"}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default Layout;
