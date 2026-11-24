import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function LoginPage() {
    const { user, signIn } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    if (user)
        return _jsx(Navigate, { to: "/", replace: true });
    function handleSubmit(event) {
        event.preventDefault();
        setError("");
        if (!email.trim() || !password) {
            setError("Enter your email and password.");
            return;
        }
        if (!emailPattern.test(email.trim())) {
            setError("Enter a valid email address.");
            return;
        }
        const result = signIn(email, password);
        if (!result.ok) {
            setError(result.error);
            return;
        }
        navigate("/", { replace: true });
    }
    return (_jsx("main", { className: "auth-page", children: _jsxs("section", { className: "auth-card", "aria-labelledby": "login-heading", children: [_jsx(Link, { className: "auth-brand", to: "/", "aria-label": "Nudge home", children: "Nudge" }), _jsx("p", { className: "eyebrow", children: "Welcome back" }), _jsx("h1", { id: "login-heading", children: "Log in" }), _jsx("p", { className: "auth-description", children: "Sign in to continue to your tasks." }), _jsxs("form", { className: "auth-form", onSubmit: handleSubmit, noValidate: true, children: [_jsx("label", { htmlFor: "login-email", children: "Email" }), _jsx("input", { id: "login-email", type: "email", autoComplete: "email", required: true, value: email, onChange: (event) => setEmail(event.target.value) }), _jsx("label", { htmlFor: "login-password", children: "Password" }), _jsx("input", { id: "login-password", type: "password", autoComplete: "current-password", required: true, value: password, onChange: (event) => setPassword(event.target.value) }), error && (_jsx("p", { className: "auth-error", role: "alert", "aria-live": "polite", children: error })), _jsx("button", { className: "button primary", type: "submit", children: "Log in" })] }), _jsxs("p", { className: "auth-switch", children: ["New to Nudge? ", _jsx(Link, { to: "/signup", children: "Create an account" })] }), _jsx("p", { className: "auth-demo-note", children: "Demo only \u2014 not a secure login." })] }) }));
}
