import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CategoriesProvider } from "../context/CategoriesContext";
import { TasksProvider } from "../context/TasksContext";
import type { Task } from "../types/task";
import { TaskForm } from "./TaskForm";

const task: Task = {
  id: "undated-task",
  title: "Task without a due date",
  categoryId: null,
  priority: "low",
  dueDate: null,
  completed: false,
  createdAt: "2026-01-01T12:00:00.000Z",
};

describe("TaskForm", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("preserves an empty due date when editing a task", async () => {
    window.localStorage.setItem("todo.tasks", JSON.stringify([task]));
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <CategoriesProvider>
        <TasksProvider>
          <TaskForm task={task} onClose={onClose} />
        </TasksProvider>
      </CategoriesProvider>,
    );

    expect(screen.getByLabelText("Due date")).toHaveValue("");
    await user.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() => {
      const savedTasks = JSON.parse(
        window.localStorage.getItem("todo.tasks") ?? "[]",
      ) as Task[];
      expect(savedTasks.find((savedTask) => savedTask.id === task.id)?.dueDate)
        .toBeNull();
    });
    expect(onClose).toHaveBeenCalledOnce();
  });
});
