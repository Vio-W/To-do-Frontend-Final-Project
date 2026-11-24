import { createContext, useCallback, useMemo } from "react";
import type { ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Category } from "../types";
import { createId } from "../utils/id";
import { seedCategories } from "../utils/seedData";

export interface CategoriesContextValue {
  categories: Category[];
  getCategory: (id: string | null) => Category | undefined;
  addCategory: (name: string, color: string) => Category;
  updateCategory: (id: string, changes: Partial<Omit<Category, "id">>) => void;
  deleteCategory: (id: string) => void;
}

export const CategoriesContext = createContext<CategoriesContextValue | null>(null);

export function CategoriesProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useLocalStorage<Category[]>(
    "todo.categories",
    seedCategories
  );

  const getCategory = useCallback(
    (id: string | null) => categories.find((c) => c.id === id),
    [categories]
  );

  const addCategory = useCallback(
    (name: string, color: string) => {
      const trimmedName = name.trim();
      if (!trimmedName) {
        throw new Error("Category name cannot be empty");
      }

      const category: Category = { id: createId(), name: trimmedName, color };
      setCategories((prev) => [...prev, category]);
      return category;
    },
    [setCategories]
  );

  const updateCategory = useCallback(
    (id: string, changes: Partial<Omit<Category, "id">>) => {
      setCategories((prev) =>
        prev.map((c) => (c.id === id ? { ...c, ...changes } : c))
      );
    },
    [setCategories]
  );

  const deleteCategory = useCallback(
    (id: string) => {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    },
    [setCategories]
  );

  const value = useMemo(
    () => ({ categories, getCategory, addCategory, updateCategory, deleteCategory }),
    [categories, getCategory, addCategory, updateCategory, deleteCategory]
  );

  return (
    <CategoriesContext.Provider value={value}>
      {children}
    </CategoriesContext.Provider>
  );
}