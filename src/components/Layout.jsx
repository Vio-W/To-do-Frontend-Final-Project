import {
  CalendarDays,
  CircleCheck,
  Grid2X2,
  House,
  UserRound,
} from "lucide-react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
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
    <div className="min-h-dvh text-ink">
      <main
        className="mx-auto min-h-dvh w-full max-w-2xl px-4 pb-28 pt-5 sm:px-6"
        id="main-content"
      >
        {pathname !== "/profile" && (
          <header className="mb-6 flex justify-end">
            <div
              aria-label={`${user?.name || "User"} avatar`}
              className="profile-avatar-small"
              role="img"
            >
              {initial}
            </div>
          </header>
        )}
        <Outlet />
      </main>

      <nav
        aria-label="Primary navigation"
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center justify-between rounded-full bg-primary px-1.5 py-1 text-primary-contrast"
      >
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            aria-label={label}
            className={({ isActive }) =>
              isActive
                ? "flex h-11 items-center justify-center gap-1 rounded-full bg-primary-contrast px-2.5 text-xs font-medium text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-contrast"
                : "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-primary-contrast transition-colors hover:bg-primary-contrast hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-contrast"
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
