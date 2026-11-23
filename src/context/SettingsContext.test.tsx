import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { SettingsProvider, useSettings } from "./SettingsContext";

function wrapper({ children }: { children: ReactNode }) {
  return <SettingsProvider>{children}</SettingsProvider>;
}

describe("SettingsContext", () => {
  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it("starts with the light theme", () => {
    const { result } = renderHook(() => useSettings(), { wrapper });
    expect(result.current.settings.theme).toBe("light");
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("toggles the theme and saves it", () => {
    const { result } = renderHook(() => useSettings(), { wrapper });

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.settings.theme).toBe("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(window.localStorage.getItem("nudge.settings")).toContain("dark");
  });

  it("sets a specific theme", () => {
    const { result } = renderHook(() => useSettings(), { wrapper });

    act(() => {
      result.current.setTheme("dark");
    });

    expect(result.current.settings.theme).toBe("dark");
  });
});