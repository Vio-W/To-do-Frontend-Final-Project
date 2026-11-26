import { useEffect, useReducer, useState } from "react";

function readStoredValue(key, initialValue) {
  try {
    const item = window.localStorage.getItem(key);
    return item === null ? initialValue : JSON.parse(item);
  } catch {
    return initialValue;
  }
}

function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be blocked or full. The app can continue in memory.
  }
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStoredValue(key, initialValue));

  useEffect(() => {
    writeStoredValue(key, value);
  }, [key, value]);

  return [value, setValue];
}

export function useLocalStorageReducer(
  key,
  initialValue,
  reducer,
  normalizeStoredValue = (value) => value,
) {
  const [value, dispatch] = useReducer(
    reducer,
    { key, initialValue, normalizeStoredValue },
    ({ key: storageKey, initialValue: fallbackValue, normalizeStoredValue }) =>
      normalizeStoredValue(readStoredValue(storageKey, fallbackValue)),
  );

  useEffect(() => {
    writeStoredValue(key, value);
  }, [key, value]);

  return [value, dispatch];
}
