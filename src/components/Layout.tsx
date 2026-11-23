import { NavLink, Outlet } from "react-router-dom";

const navigation = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/tasks", label: "Tasks", end: false },
  { to: "/calendar", label: "Calendar", end: false },
    { to: "/categories", label: "Categories", end: false },
    { to: "/settings", label: "Settings", end: false },
];

export default function Layout(){
    return(
        <div className="app-shell">
            <a className="skip-link" href="#main-content">
                Skip to main content
            </a>
            <header className="app-header">
                <NavLink className="app-brand" to="/">
                Nudge 
                </NavLink>
                <nav aria-label="Main navigation">
                    {navigation.map(({ to, label, end})=>(
                    <NavLink key={to} to={to} end={end}>
                    {label}
                </NavLink>
                 ))}
                </nav>
            </header>
            <main className="app-main" id="main-content">
                <Outlet/>
            </main>
        </div>
    )
}
