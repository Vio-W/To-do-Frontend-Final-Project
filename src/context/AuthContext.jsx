import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useCallback, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { createId } from "../utils/id";
export const AuthContext = createContext(null);
export function AuthProvider({ children }) {
    const [user, setUser] = useLocalStorage("todo.user", null);
    const [accounts, setAccounts] = useLocalStorage("todo.accounts", []);
    const signUp = useCallback((name, email, password) => {
        const normalizedEmail = email.trim().toLowerCase();
        if (accounts.some((account) => account.email === normalizedEmail)) {
            return { ok: false, error: "Email already registered." };
        }
        const account = {
            id: createId(),
            name: name.trim(),
            email: normalizedEmail,
            password,
        };
        setAccounts((previous) => [...previous, account]);
        setUser({ id: account.id, name: account.name, email: account.email });
        return { ok: true };
    }, [accounts, setAccounts, setUser]);
    const signIn = useCallback((email, password) => {
        const normalizedEmail = email.trim().toLowerCase();
        const account = accounts.find((candidate) => candidate.email === normalizedEmail &&
            candidate.password === password);
        if (!account) {
            return { ok: false, error: "Wrong email or password." };
        }
        setUser({
            id: account.id,
            name: account.name,
            email: account.email,
        });
        return { ok: true };
    }, [accounts, setUser]);
    const signOut = useCallback(() => {
        setUser(null);
    }, [setUser]);
    const updateProfile = useCallback((changes) => {
        if (!user) {
            return { ok: false, error: "You must be signed in to update your profile." };
        }
        const name = changes.name?.trim() ?? user.name;
        const email = changes.email?.trim().toLowerCase() ?? user.email;
        if (!name || !email) {
            return { ok: false, error: "Name and email are required." };
        }
        if (accounts.some((account) => account.id !== user.id && account.email === email)) {
            return { ok: false, error: "Email already registered." };
        }
        const updatedUser = { ...user, name, email };
        setUser(updatedUser);
        setAccounts((previous) => previous.map((account) => account.id === user.id ? { ...account, name, email } : account));
        return { ok: true };
    }, [accounts, setAccounts, setUser, user]);
    const value = useMemo(() => ({ user, signUp, signIn, signOut, updateProfile }), [user, signUp, signIn, signOut, updateProfile]);
    return _jsx(AuthContext.Provider, { value: value, children: children });
}
