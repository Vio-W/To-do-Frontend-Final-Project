import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { CategoriesProvider, useCategories } from "./CategoriesContext";

function wrapper({ children }: { children: ReactNode }) {
  return <CategoriesProvider>{children}</CategoriesProvider>;
}

describe("CategoriesContext", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("adds a category and trims its name", () => {
    const { result } = renderHook(() => useCategories(), { wrapper });
    const before = result.current.categories.length;

    act(() => {
      result.current.addCategory("  Health  ", "#ff0000");
    });

    expect(result.current.categories).toHaveLength(before + 1);
    const added = result.current.categories[before];
    expect(added.name).toBe("Health");
    expect(added.color).toBe("#ff0000");
  });

  it("updates a category", () => {
    const { result } = renderHook(() => useCategories(), { wrapper });
    const id = result.current.categories[0].id;

    act(() => {
      result.current.updateCategory(id, { name: "Renamed" });
    });

    expect(result.current.getCategory(id)?.name).toBe("Renamed");
  });

  it("deletes a category", () => {
    const { result } = renderHook(() => useCategories(), { wrapper });
    const id = result.current.categories[0].id;

    act(() => {
      result.current.deleteCategory(id);
    });

    expect(result.current.getCategory(id)).toBeUndefined();
  });

  it("returns undefined for a null category id", () => {
    const { result } = renderHook(() => useCategories(), { wrapper });
    expect(result.current.getCategory(null)).toBeUndefined();
  });
});
