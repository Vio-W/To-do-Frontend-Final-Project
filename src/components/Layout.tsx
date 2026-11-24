import { NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/", label: "Today", icon: "⌂" },
  { to: "/upcoming", label: "Upcoming", icon: "◷" },
  { to: "/completed", label: "Completed", icon: "✓" },
  { to: "/categories", label: "Category", icon: "⊞" },
  { to: "/profile", label: "Profile", icon: "○" },
];

export function Layout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink className="brand" to="/" aria-label="Today">
          <span className="brand-mark">T</span>
          <span>Taskly</span>
        </NavLink>
        <nav aria-label="Primary navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"}>
              <span>{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="content" id="main-content">
        <Outlet />
      </main>
      <nav className="bottom-nav" aria-label="Primary navigation">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === "/"}>
            <span>{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

export default Layout;
