import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TasksProvider, useTasks } from "./TasksContext";

function wrapper({ children }: { children: ReactNode }) {
  return <TasksProvider>{children}</TasksProvider>;
}

const input = {
  title: "Write tests",
  description: "",
  priority: "medium" as const,
  dueDate: null,
  categoryId: null,
};

describe("TasksContext", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("adds a task that starts incomplete", () => {
    const { result } = renderHook(() => useTasks(), { wrapper });
    const before = result.current.tasks.length;

    act(() => {
      result.current.addTask(input);
    });

    expect(result.current.tasks).toHaveLength(before + 1);
    expect(result.current.tasks[0].title).toBe("Write tests");
    expect(result.current.tasks[0].completed).toBe(false);
  });

  it("updates a task", () => {
    const { result } = renderHook(() => useTasks(), { wrapper });
    const id = result.current.tasks[0].id;

    act(() => {
      result.current.updateTask(id, { title: "Renamed" });
    });

    expect(result.current.getTask(id)?.title).toBe("Renamed");
  });

  it("toggles a task", () => {
    const { result } = renderHook(() => useTasks(), { wrapper });
    const id = result.current.tasks[0].id;

    act(() => {
      result.current.toggleTask(id);
    });

    expect(result.current.getTask(id)?.completed).toBe(true);
  });

  it("deletes a task", () => {
    const { result } = renderHook(() => useTasks(), { wrapper });
    const id = result.current.tasks[0].id;

    act(() => {
      result.current.deleteTask(id);
    });

    expect(result.current.getTask(id)).toBeUndefined();
  });

  it("clears a deleted category from tasks", () => {
    const { result } = renderHook(() => useTasks(), { wrapper });
    const task = result.current.tasks.find((t) => t.categoryId !== null)!;

    act(() => {
      result.current.clearCategory(task.categoryId!);
    });

    expect(result.current.getTask(task.id)?.categoryId).toBeNull();
  });

  it("saves tasks to localStorage", () => {
    const { result } = renderHook(() => useTasks(), { wrapper });

    act(() => {
      result.current.addTask(input);
    });

    expect(window.localStorage.getItem("nudge.tasks")).toContain("Write tests");
  });

  it("throws a clear error without a provider", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useTasks())).toThrow(/TasksProvider/);
    spy.mockRestore();
  });
});