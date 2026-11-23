import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useLocalStorage } from "./useLocalStorage";

describe("useLocalStorage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("returns the initial value when nothing is stored", () => {
    const { result } = renderHook(() => useLocalStorage("test", "hello"));
    expect(result.current[0]).toBe("hello");
  });

  it("reads an existing stored value", () => {
    window.localStorage.setItem("test", JSON.stringify("saved"));
    const { result } = renderHook(() => useLocalStorage("test", "hello"));
    expect(result.current[0]).toBe("saved");
  });

  it("saves updates to localStorage", () => {
    const { result } = renderHook(() => useLocalStorage("test", "hello"));
    act(() => {
      result.current[1]("changed");
    });
    expect(result.current[0]).toBe("changed");
    expect(window.localStorage.getItem("test")).toBe(JSON.stringify("changed"));
  });

  it("supports functional updates", () => {
    const { result } = renderHook(() => useLocalStorage("count", 1));
    act(() => {
      result.current[1]((prev) => prev + 1);
    });
    expect(result.current[0]).toBe(2);
  });

  it("falls back to the initial value when stored data is corrupt", () => {
    window.localStorage.setItem("test", "{not valid json");
    const { result } = renderHook(() => useLocalStorage("test", "fallback"));
    expect(result.current[0]).toBe("fallback");
  });
});