import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export function SignupPage() {
    const { user, signUp } = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    if (user)
        return _jsx(Navigate, { to: "/", replace: true });
    function handleSubmit(event) {
        event.preventDefault();
        setError("");
        if (!name.trim() || !email.trim() || !password || !confirmPassword) {
            setError("Complete all fields.");
            return;
        }
        if (!emailPattern.test(email.trim())) {
            setError("Enter a valid email address.");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        const result = signUp(name, email, password);
        if (!result.ok) {
            setError(result.error);
            return;
        }
        navigate("/", { replace: true });
    }
    return (_jsx("main", { className: "auth-page", children: _jsxs("section", { className: "auth-card", "aria-labelledby": "signup-heading", children: [_jsx(Link, { className: "auth-brand", to: "/", "aria-label": "Nudge home", children: "Nudge" }), _jsx("p", { className: "eyebrow", children: "Get started" }), _jsx("h1", { id: "signup-heading", children: "Create your account" }), _jsx("p", { className: "auth-description", children: "Set up a demo account to try Nudge." }), _jsxs("form", { className: "auth-form", onSubmit: handleSubmit, noValidate: true, children: [_jsx("label", { htmlFor: "signup-name", children: "Name" }), _jsx("input", { id: "signup-name", type: "text", autoComplete: "name", required: true, value: name, onChange: (event) => setName(event.target.value) }), _jsx("label", { htmlFor: "signup-email", children: "Email" }), _jsx("input", { id: "signup-email", type: "email", autoComplete: "email", required: true, value: email, onChange: (event) => setEmail(event.target.value) }), _jsx("label", { htmlFor: "signup-password", children: "Password" }), _jsx("input", { id: "signup-password", type: "password", autoComplete: "new-password", required: true, value: password, onChange: (event) => setPassword(event.target.value) }), _jsx("label", { htmlFor: "signup-confirm-password", children: "Confirm password" }), _jsx("input", { id: "signup-confirm-password", type: "password", autoComplete: "new-password", required: true, value: confirmPassword, onChange: (event) => setConfirmPassword(event.target.value) }), error && (_jsx("p", { className: "auth-error", role: "alert", "aria-live": "polite", children: error })), _jsx("button", { className: "button primary", type: "submit", children: "Sign up" })] }), _jsxs("p", { className: "auth-switch", children: ["Already have an account? ", _jsx(Link, { to: "/login", children: "Log in" })] }), _jsx("p", { className: "auth-demo-note", children: "Demo only \u2014 not a secure login." })] }) }));
}
