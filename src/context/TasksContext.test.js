import { createElement } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useTasks } from "../hooks/useTasks";
import { TASK_ACTIONS, TasksProvider, tasksReducer } from "./TasksContext";

const task = {
  id: "task-1",
  title: "Test task",
  description: "",
  categoryId: "school",
  priority: "medium",
  dueDate: "2026-11-25",
  completed: false,
  createdAt: "2026-11-25T00:00:00.000Z",
};

describe("tasksReducer", () => {
  it("adds a task and limits its description to 200 characters", () => {
    const result = tasksReducer([], {
      type: TASK_ACTIONS.ADD_TASK,
      task: { ...task, description: "x".repeat(220) },
    });

    expect(result).toHaveLength(1);
    expect(result[0].description).toHaveLength(200);
  });

  it("edits and deletes only the selected task", () => {
    const otherTask = { ...task, id: "task-2" };
    const edited = tasksReducer([task, otherTask], {
      type: TASK_ACTIONS.EDIT_TASK,
      id: task.id,
      changes: { title: "Updated task" },
    });

    expect(edited[0].title).toBe("Updated task");
    expect(edited[1]).toBe(otherTask);
    expect(tasksReducer(edited, {
      type: TASK_ACTIONS.DELETE_TASK,
      id: task.id,
    })).toEqual([otherTask]);
  });

  it("sets and clears completion timestamps when toggling a task", () => {
    const completed = tasksReducer([task], {
      type: TASK_ACTIONS.TOGGLE_TASK,
      id: task.id,
      completedAt: "2026-11-25T10:00:00.000Z",
    });

    expect(completed[0]).toMatchObject({
      completed: true,
      completedAt: "2026-11-25T10:00:00.000Z",
    });

    const active = tasksReducer(completed, {
      type: TASK_ACTIONS.TOGGLE_TASK,
      id: task.id,
      completedAt: "2026-11-25T11:00:00.000Z",
    });

    expect(active[0].completed).toBe(false);
    expect(active[0].completedAt).toBeUndefined();
  });
});

function TaskHarness() {
  const { tasks } = useTasks();
  return createElement(
    "ul",
    null,
    tasks.map((item) => createElement("li", { key: item.id }, item.title)),
  );
}

function renderTasks() {
  return render(
    createElement(TasksProvider, null, createElement(TaskHarness)),
  );
}

describe("TasksProvider", () => {
  it("starts with no sample tasks for a new browser session", () => {
    window.localStorage.clear();

    renderTasks();

    expect(screen.queryByText("Review project notes")).not.toBeInTheDocument();
    expect(screen.queryByText("Morning walk")).not.toBeInTheDocument();
    expect(window.localStorage.getItem("todo.tasks")).toBe("[]");
  });

  it("removes only legacy sample tasks from saved data", () => {
    window.localStorage.clear();
    window.localStorage.setItem(
      "todo.tasks",
      JSON.stringify([
        {
          ...task,
          id: "legacy-review",
          title: "Review project notes",
          description: "Check the latest notes and list the next actions.",
          categoryId: "work",
          priority: "high",
          dueTime: "09:30",
        },
        {
          ...task,
          id: "legacy-walk",
          title: "Morning walk",
          description: "",
          categoryId: "health",
          priority: "medium",
          dueTime: "08:00",
          completed: true,
        },
        { ...task, id: "user-task", title: "Call the dentist" },
      ]),
    );

    renderTasks();

    expect(screen.queryByText("Review project notes")).not.toBeInTheDocument();
    expect(screen.queryByText("Morning walk")).not.toBeInTheDocument();
    expect(screen.getByText("Call the dentist")).toBeInTheDocument();
    expect(window.localStorage.getItem("todo.tasks.seed-cleanup.v1")).toBe(
      "done",
    );
    expect(JSON.parse(window.localStorage.getItem("todo.tasks"))).toHaveLength(
      1,
    );
  });

  it("does not remove matching tasks after the one-time cleanup", () => {
    window.localStorage.clear();
    window.localStorage.setItem("todo.tasks.seed-cleanup.v1", "done");
    window.localStorage.setItem(
      "todo.tasks",
      JSON.stringify([
        {
          ...task,
          title: "Review project notes",
          description: "Check the latest notes and list the next actions.",
          categoryId: "work",
          priority: "high",
          dueTime: "09:30",
        },
      ]),
    );

    renderTasks();

    expect(screen.getByText("Review project notes")).toBeInTheDocument();
  });
});
