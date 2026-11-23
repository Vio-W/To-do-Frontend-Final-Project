import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

const navigation = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/tasks", label: "Tasks", end: false },
  { to: "/calendar", label: "Calendar", end: false },
    { to: "/categories", label: "Categories", end: false },
    { to: "/settings", label: "Settings", end: false },
];

export default function Layout(){
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);
    return(
        <div className="app-shell">
            <a className="skip-link" href="#main-content">
                Skip to main content
            </a>
            <header
        className="app-header"
        onKeyDown={(event) => {
          if (event.key === "Escape") closeMenu();
        }}
      >
        <NavLink className="app-brand" to="/" onClick={closeMenu}>
          Nudge
        </NavLink>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          id="main-nav"
          className={menuOpen ? "main-nav is-open" : "main-nav"}
          aria-label="Main navigation"
        >
          {navigation.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} onClick={closeMenu}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="app-main" id="main-content">
        <Outlet />
      </main>
    </div>
  );
}