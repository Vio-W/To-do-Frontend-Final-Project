import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from "react";
import type { ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Settings, Theme } from "../types";
import { defaultSettings } from "../utils/seedData";

interface SettingsContextValue {
  settings: Settings;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(
  undefined,
);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useLocalStorage<Settings>(
    "nudge.settings",
    defaultSettings,
  );

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
  }, [settings.theme]);

  const setTheme = useCallback(
    (theme: Theme) => setSettings((prev) => ({ ...prev, theme })),
    [setSettings],
  );

  const toggleTheme = useCallback(
    () =>
      setSettings((prev) => ({
        ...prev,
        theme: prev.theme === "light" ? "dark" : "light",
      })),
    [setSettings],
  );

  const value = useMemo(
    () => ({ settings, setTheme, toggleTheme }),
    [settings, setTheme, toggleTheme],
  );

  return (
    <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used inside a SettingsProvider");
  }
  return context;
}