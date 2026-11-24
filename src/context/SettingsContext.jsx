import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useCallback, useEffect, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { defaultSettings } from "../utils/seedData";
export const SettingsContext = createContext(null);
export function SettingsProvider({ children }) {
    const [settings, setSettings] = useLocalStorage("todo.settings", defaultSettings);
    // Side effect: keep the <html> tag in sync so CSS can switch themes
    useEffect(() => {
        const theme = settings.theme ?? (settings.darkMode ? "dark" : "light");
        document.documentElement.dataset.theme = theme;
    }, [settings.theme, settings.darkMode]);
    const setTheme = useCallback((theme) => {
        setSettings((prev) => ({
            ...prev,
            theme,
            darkMode: theme === "dark",
        }));
    }, [setSettings]);
    const toggleTheme = useCallback(() => {
        setSettings((prev) => {
            const currentTheme = prev.theme ?? (prev.darkMode ? "dark" : "light");
            const theme = currentTheme === "light" ? "dark" : "light";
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
    const value = useMemo(() => ({
        settings,
        setTheme,
        toggleTheme,
        toggleDarkMode,
        toggleNotifications,
    }), [settings, setTheme, toggleTheme, toggleDarkMode, toggleNotifications]);
    return (_jsx(SettingsContext.Provider, { value: value, children: children }));
}
