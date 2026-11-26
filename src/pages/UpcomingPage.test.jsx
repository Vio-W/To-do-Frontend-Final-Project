import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CategoriesContext } from "../context/CategoriesContext";
import { TasksContext } from "../context/TasksContext";
import { UpcomingPage } from "./UpcomingPage";

const tasks = [
  {
    id: "today",
    title: "Today's task",
    categoryId: "work",
    priority: "medium",
    dueDate: "2026-11-26",
    completed: false,
  },
  {
    id: "tomorrow",
    title: "Tomorrow's task",
    categoryId: "work",
    priority: "medium",
    dueDate: "2026-11-27",
    completed: false,
  },
  {
    id: "week-edge",
    title: "Last task this week",
    categoryId: "work",
    priority: "medium",
    dueDate: "2026-12-02",
    completed: false,
  },
  {
    id: "next-month",
    title: "Next month's task",
    categoryId: "work",
    priority: "medium",
    dueDate: "2026-12-03",
    completed: false,
  },
  {
    id: "completed",
    title: "Already completed",
    categoryId: "work",
    priority: "medium",
    dueDate: "2026-11-27",
    completed: true,
  },
];

function renderUpcomingPage() {
  return render(
    <CategoriesContext.Provider value={{ categories: [] }}>
      <TasksContext.Provider value={{ tasks, toggleTask: vi.fn() }}>
        <UpcomingPage />
      </TasksContext.Provider>
    </CategoriesContext.Provider>,
  );
}

describe("UpcomingPage", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 10, 26, 12));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows today through the seventh day and excludes completed tasks", () => {
    renderUpcomingPage();

    expect(screen.getByText("Today's task")).toBeInTheDocument();
    expect(screen.getByText("Tomorrow's task")).toBeInTheDocument();
    expect(screen.getByText("Last task this week")).toBeInTheDocument();
    expect(screen.queryByText("Next month's task")).not.toBeInTheDocument();
    expect(screen.queryByText("Already completed")).not.toBeInTheDocument();
  });

  it("filters to the selected calendar date", () => {
    renderUpcomingPage();

    fireEvent.click(
      screen.getByRole("button", { name: /Friday, November 27, has tasks/ }),
    );

    expect(screen.getByText("Tomorrow's task")).toBeInTheDocument();
    expect(screen.queryByText("Today's task")).not.toBeInTheDocument();
  });

  it("shows a selected calendar date even when it is outside the active range", () => {
    renderUpcomingPage();

    fireEvent.click(
      within(screen.getByRole("region", { name: "Choose a date" })).getByRole(
        "button",
        { name: "Next month" },
      ),
    );
    fireEvent.click(
      screen.getByRole("button", { name: /Thursday, December 3, has tasks/ }),
    );

    expect(screen.getByText("Next month's task")).toBeInTheDocument();
    expect(screen.queryByText("Today's task")).not.toBeInTheDocument();
  });

  it("shows the next calendar month's tasks when that range is selected", () => {
    renderUpcomingPage();

    fireEvent.click(
      within(screen.getByRole("group", { name: "Upcoming task range" })).getByRole(
        "button",
        { name: "Next month" },
      ),
    );

    expect(screen.getByText("Next month's task")).toBeInTheDocument();
    expect(screen.queryByText("Today's task")).not.toBeInTheDocument();
  });
});
