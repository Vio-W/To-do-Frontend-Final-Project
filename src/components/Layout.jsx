import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { NavLink, Outlet } from "react-router-dom";
const links = [
    { to: "/", label: "Today", icon: "⌂" },
    { to: "/upcoming", label: "Upcoming", icon: "◷" },
    { to: "/completed", label: "Completed", icon: "✓" },
    { to: "/categories", label: "Category", icon: "⊞" },
    { to: "/profile", label: "Profile", icon: "○" },
];
export function Layout() {
    return (_jsxs("div", { className: "app-shell", children: [_jsxs("aside", { className: "sidebar", children: [_jsxs(NavLink, { className: "brand", to: "/", "aria-label": "Nudge home", children: [_jsx("span", { className: "brand-mark", children: "N" }), _jsx("span", { children: "Nudge" })] }), _jsx("nav", { "aria-label": "Primary navigation", children: links.map((link) => (_jsxs(NavLink, { to: link.to, end: link.to === "/", children: [_jsx("span", { children: link.icon }), link.label] }, link.to))) })] }), _jsx("main", { className: "content", id: "main-content", children: _jsx(Outlet, {}) }), _jsx("nav", { className: "bottom-nav", "aria-label": "Primary navigation", children: links.map((link) => (_jsxs(NavLink, { to: link.to, end: link.to === "/", children: [_jsx("span", { children: link.icon }), link.label] }, link.to))) })] }));
}
export default Layout;
