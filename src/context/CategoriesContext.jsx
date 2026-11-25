import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useCallback, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { createId } from "../utils/id";
import { seedCategories } from "../utils/seedData";

export const CategoriesContext = createContext(null);

export function CategoriesProvider({ children }) {
  const [categories, setCategories] = useLocalStorage(
    "todo.categories",
    seedCategories,
  );

  const getCategory = useCallback(
    (id) => categories.find((category) => category.id === id),
    [categories],
  );

  const addCategory = useCallback(
    (name, color, description = "") => {
      const trimmedName = name.trim();
      if (!trimmedName) {
        throw new Error("Category name cannot be empty");
      }

      const trimmedDescription = description.trim();
      const category = {
        id: createId(),
        name: trimmedName,
        ...(color ? { color } : {}),
        ...(trimmedDescription ? { description: trimmedDescription } : {}),
      };

      setCategories((previous) => [...previous, category]);
      return category;
    },
    [setCategories],
  );

  const updateCategory = useCallback(
    (id, changes) => {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === id ? { ...category, ...changes } : category,
        ),
      );
    },
    [setCategories],
  );

  const deleteCategory = useCallback(
    (id) => {
      setCategories((previous) =>
        previous.filter((category) => category.id !== id),
      );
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

  return _jsx(CategoriesContext.Provider, { value, children });
}
