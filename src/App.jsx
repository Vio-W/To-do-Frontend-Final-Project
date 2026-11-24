import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import { CategoryDetailPage } from "./pages/CategoryDetailPage";
import { CategoryPage } from "./pages/CategoryPage";
import { CompletedPage } from "./pages/CompletedPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProfilePage } from "./pages/ProfilePage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { TodayPage } from "./pages/TodayPage";
import { UpcomingPage } from "./pages/UpcomingPage";
export default function App() {
    return (_jsxs(Routes, { children: [_jsx(Route, { path: "/login", element: _jsx(LoginPage, {}) }), _jsx(Route, { path: "/signup", element: _jsx(SignupPage, {}) }), _jsx(Route, { element: _jsx(ProtectedRoute, {}), children: _jsxs(Route, { element: _jsx(Layout, {}), children: [_jsx(Route, { index: true, element: _jsx(TodayPage, {}) }), _jsx(Route, { path: "upcoming", element: _jsx(UpcomingPage, {}) }), _jsx(Route, { path: "completed", element: _jsx(CompletedPage, {}) }), _jsx(Route, { path: "categories", element: _jsx(CategoryPage, {}) }), _jsx(Route, { path: "categories/:id", element: _jsx(CategoryDetailPage, {}) }), _jsx(Route, { path: "profile", element: _jsx(ProfilePage, {}) })] }) }), _jsx(Route, { path: "*", element: _jsx(NotFoundPage, {}) })] }));
}
