import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("app route scaffold", () => {
  it("renders the dashboard and main navigation", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "Dashboard" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Main navigation" }),
    ).toBeInTheDocument();
  });
});
function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

describe("routing", () => {
  it("toggles the mobile menu button", async () => {
  renderAt("/");
  const button = screen.getByRole("button", { name: /open menu/i });
  expect(button).toHaveAttribute("aria-expanded", "false");

  await userEvent.click(button);

  expect(screen.getByRole("button", { name: /close menu/i })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
});
  it("shows the main navigation links", () => {
    renderAt("/");
    expect(screen.getByRole("link", { name: "Tasks" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Calendar" })).toBeInTheDocument();
  });

  it("reads the due date from the new task URL", () => {
    renderAt("/tasks/new?due=2026-12-01");
    expect(screen.getByText(/2026-12-01/)).toBeInTheDocument();
  });

  it("ignores an invalid due date", () => {
    renderAt("/tasks/new?due=abc");
    expect(screen.getByText(/none/)).toBeInTheDocument();
  });

  it("reads the task id from the detail URL", () => {
    renderAt("/tasks/abc123");
    expect(screen.getByText(/abc123/)).toBeInTheDocument();
  });
});