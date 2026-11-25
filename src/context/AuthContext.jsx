import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useCallback, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { createId } from "../utils/id";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage("todo.user", null);
  const [accounts, setAccounts] = useLocalStorage("todo.accounts", []);

  const signUp = useCallback(
    (name, email, password, phone = "") => {
      const normalizedName = name.trim();
      const normalizedEmail = email.trim().toLowerCase();

      if (!normalizedName || !normalizedEmail || !password) {
        return { ok: false, error: "Complete all fields." };
      }
      if (!emailPattern.test(normalizedEmail)) {
        return { ok: false, error: "Enter a valid email address." };
      }
      if (password.length < 6) {
        return { ok: false, error: "Password must be at least 6 characters." };
      }
      if (accounts.some((account) => account.email === normalizedEmail)) {
        return { ok: false, error: "Email already registered." };
      }

      // Passwords are stored as plain text for this insecure demo only.
      const account = {
        id: createId(),
        name: normalizedName,
        email: normalizedEmail,
        password,
        ...(phone.trim() ? { phone: phone.trim() } : {}),
      };

      setAccounts((previous) => [...previous, account]);
      setUser({
        id: account.id,
        name: account.name,
        email: account.email,
        ...(account.phone ? { phone: account.phone } : {}),
      });

      return { ok: true };
    },
    [accounts, setAccounts, setUser],
  );

  const signIn = useCallback(
    (email, password) => {
      const normalizedEmail = email.trim().toLowerCase();
      const account = accounts.find(
        (candidate) =>
          candidate.email === normalizedEmail && candidate.password === password,
      );

      if (!account) {
        return { ok: false, error: "Wrong email or password." };
      }

      setUser({
        id: account.id,
        name: account.name,
        email: account.email,
        ...(account.phone ? { phone: account.phone } : {}),
      });

      return { ok: true };
    },
    [accounts, setUser],
  );

  const signOut = useCallback(() => {
    setUser(null);
  }, [setUser]);

  const updateProfile = useCallback(
    (changes) => {
      if (!user) {
        return {
          ok: false,
          error: "You must be signed in to update your profile.",
        };
      }

      const name = changes.name?.trim() ?? user.name;
      const email = changes.email?.trim().toLowerCase() ?? user.email;
      const phone = changes.phone?.trim() ?? user.phone ?? "";

      if (!name || !email) {
        return { ok: false, error: "Name and email are required." };
      }
      if (!emailPattern.test(email)) {
        return { ok: false, error: "Enter a valid email address." };
      }
      if (
        accounts.some(
          (account) => account.id !== user.id && account.email === email,
        )
      ) {
        return { ok: false, error: "Email already registered." };
      }

      const updatedUser = {
        ...user,
        name,
        email,
        ...(phone ? { phone } : {}),
      };

      setUser(updatedUser);
      setAccounts((previous) =>
        previous.map((account) =>
          account.id === user.id
            ? { ...account, name, email, ...(phone ? { phone } : {}) }
            : account,
        ),
      );

      return { ok: true };
    },
    [accounts, setAccounts, setUser, user],
  );

  const value = useMemo(
    () => ({ user, signUp, signIn, signOut, updateProfile }),
    [user, signUp, signIn, signOut, updateProfile],
  );

  return _jsx(AuthContext.Provider, { value, children });
}
