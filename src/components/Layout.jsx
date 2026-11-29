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
          <Link
            aria-label={`${user?.name || "Your"} profile`}
            className="profile-avatar-small"
            to="/profile"
          >
            {initial}
          </Link>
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
        className="mobile-bottom-nav fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom,0px)+1.25rem)] z-50 mx-auto flex w-[calc(100%-3rem)] max-w-md items-center gap-1 rounded-full bg-primary p-2 text-primary-contrast shadow-xl shadow-black/25 ring-1 ring-black/10 lg:hidden"
      >
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            aria-label={label}
            className={({ isActive }) =>
              [
                "flex h-11 basis-11 shrink-0 items-center justify-center overflow-hidden rounded-full",
                "transition-[flex-grow,background-color,color,transform] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
                "outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary-contrast active:scale-95 motion-reduce:transition-none",
                isActive
                  ? "grow bg-primary-contrast text-primary"
                  : "grow-0 text-primary-contrast/70 hover:bg-primary-contrast/15 hover:text-primary-contrast",
              ].join(" ")
            }
            end={to === "/"}
            key={to}
            title={label}
            to={to}
          >
            {({ isActive }) => (
              <>
                <Icon
                  aria-hidden="true"
                  className="size-5 shrink-0"
                  strokeWidth={2}
                />
                <span
                  aria-hidden="true"
                  className={[
                    "overflow-hidden whitespace-nowrap text-sm font-semibold",
                    "transition-[max-width,margin,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
                    "max-[339px]:hidden",
                    isActive
                      ? "ml-1.5 max-w-24 opacity-100"
                      : "ml-0 max-w-0 opacity-0",
                  ].join(" ")}
                >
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
