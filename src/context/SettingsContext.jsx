import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useCallback, useEffect, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { defaultSettings } from "../utils/seedData";

export const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useLocalStorage(
    "todo.settings",
    defaultSettings,
  );

  useEffect(() => {
    document.documentElement.dataset.theme = settings.darkMode ? "dark" : "light";
  }, [settings.darkMode]);

  const toggleDarkMode = useCallback(() => {
    setSettings((previous) => ({
      ...previous,
      darkMode: !previous.darkMode,
    }));
  }, [setSettings]);

  const toggleNotifications = useCallback(() => {
    setSettings((previous) => ({
      ...previous,
      notifications: !previous.notifications,
    }));
  }, [setSettings]);

  const value = useMemo(
    () => ({ settings, toggleDarkMode, toggleNotifications }),
    [settings, toggleDarkMode, toggleNotifications],
  );

  return _jsx(SettingsContext.Provider, { value, children });
}
