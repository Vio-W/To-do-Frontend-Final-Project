import { createContext, useCallback, useMemo } from "react";
import type { ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { User } from "../types";
import { createId } from "../utils/id";

interface RegisteredAccount extends User {
  // Plain-text passwords are for this demo only; this is not secure authentication.
  password: string;
}

export type AuthResult =
  | { ok: true }
  | { ok: false; error: string };

export interface AuthContextValue {
  user: User | null;
  signUp: (name: string, email: string, password: string) => AuthResult;
  signIn: (email: string, password: string) => AuthResult;
  signOut: () => void;
  updateProfile: (
    changes: Partial<Pick<User, "name" | "email">>,
  ) => AuthResult;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useLocalStorage<User | null>("todo.user", null);
  const [accounts, setAccounts] = useLocalStorage<RegisteredAccount[]>(
    "todo.accounts",
    [],
  );

  const signUp = useCallback(
    (name: string, email: string, password: string): AuthResult => {
      const normalizedEmail = email.trim().toLowerCase();
      if (accounts.some((account) => account.email === normalizedEmail)) {
        return { ok: false, error: "Email already registered." };
      }

      const account: RegisteredAccount = {
        id: createId(),
        name: name.trim(),
        email: normalizedEmail,
        password,
      };

      setAccounts((previous) => [...previous, account]);
      setUser({ id: account.id, name: account.name, email: account.email });
      return { ok: true };
    },
    [accounts, setAccounts, setUser],
  );

  const signIn = useCallback(
    (email: string, password: string): AuthResult => {
      const normalizedEmail = email.trim().toLowerCase();
      const account = accounts.find(
        (candidate) =>
          candidate.email === normalizedEmail &&
          candidate.password === password,
      );

      if (!account) {
        return { ok: false, error: "Wrong email or password." };
      }

      setUser({
        id: account.id,
        name: account.name,
        email: account.email,
      });
      return { ok: true };
    },
    [accounts, setUser],
  );

  const signOut = useCallback(() => {
    setUser(null);
  }, [setUser]);

  const updateProfile = useCallback(
    (
      changes: Partial<Pick<User, "name" | "email">>,
    ): AuthResult => {
      if (!user) {
        return { ok: false, error: "You must be signed in to update your profile." };
      }

      const name = changes.name?.trim() ?? user.name;
      const email = changes.email?.trim().toLowerCase() ?? user.email;

      if (!name || !email) {
        return { ok: false, error: "Name and email are required." };
      }

      if (
        accounts.some(
          (account) => account.id !== user.id && account.email === email,
        )
      ) {
        return { ok: false, error: "Email already registered." };
      }

      const updatedUser: User = { ...user, name, email };
      setUser(updatedUser);
      setAccounts((previous) =>
        previous.map((account) =>
          account.id === user.id ? { ...account, name, email } : account,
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

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
