import { createContext, useCallback, useEffect, useMemo } from "react";
import type { ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Settings, Theme } from "../types";
import { defaultSettings } from "../utils/seedData";

export interface SettingsContextValue {
  settings: Settings;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  toggleDarkMode: () => void;
  toggleNotifications: () => void;
}

export const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useLocalStorage<Settings>(
    "todo.settings",
    defaultSettings
  );

  // Side effect: keep the <html> tag in sync so CSS can switch themes
  useEffect(() => {
    const theme = settings.theme ?? (settings.darkMode ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
  }, [settings.theme, settings.darkMode]);

  const setTheme = useCallback(
    (theme: Theme) => {
      setSettings((prev) => ({
        ...prev,
        theme,
        darkMode: theme === "dark",
      }));
    },
    [setSettings],
  );

  const toggleTheme = useCallback(() => {
    setSettings((prev) => {
      const currentTheme =
        prev.theme ?? (prev.darkMode ? "dark" : "light");
      const theme: Theme = currentTheme === "light" ? "dark" : "light";
      return { ...prev, theme, darkMode: theme === "dark" };
    });
  }, [setSettings]);

  const toggleDarkMode = useCallback(() => {
    setSettings((prev) => {
      const darkMode = !(prev.darkMode ?? prev.theme === "dark");
      return { ...prev, darkMode, theme: darkMode ? "dark" : "light" };
    });
  }, [setSettings]);

  const toggleNotifications = useCallback(() => {
    setSettings((prev) => ({ ...prev, notifications: !prev.notifications }));
  }, [setSettings]);

  const value = useMemo(
    () => ({
      settings,
      setTheme,
      toggleTheme,
      toggleDarkMode,
      toggleNotifications,
    }),
    [settings, setTheme, toggleTheme, toggleDarkMode, toggleNotifications],
  );

  return (
    <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
  );
}