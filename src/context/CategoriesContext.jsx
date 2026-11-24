import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useCallback, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { createId } from "../utils/id";
import { seedCategories } from "../utils/seedData";
export const CategoriesContext = createContext(null);
export function CategoriesProvider({ children }) {
    const [categories, setCategories] = useLocalStorage("todo.categories", seedCategories);
    const getCategory = useCallback((id) => categories.find((c) => c.id === id), [categories]);
    const addCategory = useCallback((name, color) => {
        const trimmedName = name.trim();
        if (!trimmedName) {
            throw new Error("Category name cannot be empty");
        }
        const category = { id: createId(), name: trimmedName, color };
        setCategories((prev) => [...prev, category]);
        return category;
    }, [setCategories]);
    const updateCategory = useCallback((id, changes) => {
        setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...changes } : c)));
    }, [setCategories]);
    const deleteCategory = useCallback((id) => {
        setCategories((prev) => prev.filter((c) => c.id !== id));
    }, [setCategories]);
    const value = useMemo(() => ({ categories, getCategory, addCategory, updateCategory, deleteCategory }), [categories, getCategory, addCategory, updateCategory, deleteCategory]);
    return (_jsx(CategoriesContext.Provider, { value: value, children: children }));
}
