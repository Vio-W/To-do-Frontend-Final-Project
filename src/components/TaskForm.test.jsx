import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CategoriesProvider } from "../context/CategoriesContext";
import { TasksProvider } from "../context/TasksContext";
import { TaskForm } from "./TaskForm";

describe("TaskForm date and time validation", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 10, 26, 10, 30, 45));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("blocks past times today and allows the next available minute", () => {
    const onClose = vi.fn();
    render(
      <CategoriesProvider>
        <TasksProvider>
          <TaskForm defaultDate="2026-11-26" onClose={onClose} />
        </TasksProvider>
      </CategoriesProvider>,
    );

    const title = screen.getByLabelText("Task name");
    const time = screen.getByLabelText("Time");
    fireEvent.change(title, { target: { value: "Prepare report" } });
    expect(time).toHaveAttribute("min", "10:31");

    fireEvent.change(time, { target: { value: "10:30" } });
    fireEvent.click(screen.getByRole("button", { name: "Add task" }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Choose the current time or a later time.",
    );
    expect(JSON.parse(window.localStorage.getItem("todo.tasks"))).toEqual([]);
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.change(time, { target: { value: "10:31" } });
    fireEvent.click(screen.getByRole("button", { name: "Add task" }));

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(
      JSON.parse(window.localStorage.getItem("todo.tasks"))[0],
    ).toMatchObject({
      title: "Prepare report",
      dueDate: "2026-11-26",
      dueTime: "10:31",
    });
    expect(onClose).toHaveBeenCalledOnce();
  });
});
