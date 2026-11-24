import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
export function NotFoundPage() {
    return (_jsxs("div", { className: "not-found", children: [_jsx("span", { children: "404" }), _jsx("h1", { children: "Page not found" }), _jsx("p", { children: "The page you are looking for does not exist." }), _jsx(Link, { className: "button primary", to: "/", children: "Go home" })] }));
}
