import { describe, expect, it } from "vitest";
import { TASK_ACTIONS, tasksReducer } from "./TasksContext";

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
