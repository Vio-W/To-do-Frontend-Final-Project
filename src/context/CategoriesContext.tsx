import { createContext, useCallback, useContext, useMemo } from "react";
import type { ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Category } from "../types";
import { createId } from "../utils/id";
import { seedCategories } from "../utils/seedData";

interface CategoriesContextValue {
  categories: Category[];
  getCategory: (id: string | null) => Category | undefined;
  addCategory: (name: string, color: string) => Category;
  updateCategory: (id: string, changes: Partial<Omit<Category, "id">>) => void;
  deleteCategory: (id: string) => void;
}

const CategoriesContext = createContext<CategoriesContextValue | undefined>(
  undefined,
);

export function CategoriesProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useLocalStorage<Category[]>(
    "nudge.categories",
    seedCategories,
  );

  const getCategory = useCallback(
    (id: string | null) =>
      id === null ? undefined : categories.find((category) => category.id === id),
    [categories],
  );

  const addCategory = useCallback(
    (name: string, color: string) => {
      const category: Category = { id: createId(), name: name.trim(), color };
      setCategories((prev) => [...prev, category]);
      return category;
    },
    [setCategories],
  );

  const updateCategory = useCallback(
    (id: string, changes: Partial<Omit<Category, "id">>) => {
      setCategories((prev) =>
        prev.map((category) =>
          category.id === id ? { ...category, ...changes } : category,
        ),
      );
    },
    [setCategories],
  );

  const deleteCategory = useCallback(
    (id: string) => {
      setCategories((prev) => prev.filter((category) => category.id !== id));
    },
    [setCategories],
  );

  const value = useMemo(
    () => ({
      categories,
      getCategory,
      addCategory,
      updateCategory,
      deleteCategory,
    }),
    [categories, getCategory, addCategory, updateCategory, deleteCategory],
  );

  return (
    <CategoriesContext.Provider value={value}>
      {children}
    </CategoriesContext.Provider>
  );
}

export function useCategories(): CategoriesContextValue {
  const context = useContext(CategoriesContext);
  if (!context) {
    throw new Error("useCategories must be used inside a CategoriesProvider");
  }
  return context;
}