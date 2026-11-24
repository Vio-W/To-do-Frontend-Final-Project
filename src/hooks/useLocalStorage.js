import { useEffect, useState } from "react";
function readStoredValue(key, initialValue) {
    try {
        const item = window.localStorage.getItem(key);
        return item === null ? initialValue : JSON.parse(item);
    }
    catch {
        return initialValue;
    }
}
export function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        return readStoredValue(key, initialValue);
    });
    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        }
        catch {
            // Storage may be blocked or full. The app should continue in memory.
        }
    }, [key, value]);
    return [value, setValue];
}
