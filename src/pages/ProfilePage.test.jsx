import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { CategoriesProvider } from "../context/CategoriesContext";
import { SettingsProvider } from "../context/SettingsContext";
import { TasksProvider } from "../context/TasksContext";
import { ProfilePage } from "./ProfilePage";

function renderProfilePage() {
  return render(
    <MemoryRouter initialEntries={["/profile"]}>
      <SettingsProvider>
        <AuthProvider>
          <CategoriesProvider>
            <TasksProvider>
              <Routes>
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/login" element={<p>Login page</p>} />
              </Routes>
            </TasksProvider>
          </CategoriesProvider>
        </AuthProvider>
      </SettingsProvider>
    </MemoryRouter>,
  );
}

describe("ProfilePage", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    window.localStorage.clear();
    window.localStorage.setItem(
      "todo.user",
      JSON.stringify({
        id: "user-1",
        name: "Ada Lovelace",
        email: "ada@example.com",
      }),
    );
    window.localStorage.setItem(
      "todo.accounts",
      JSON.stringify([
        {
          id: "user-1",
          name: "Ada Lovelace",
          email: "ada@example.com",
          password: "demo-pass",
        },
      ]),
    );
  });

  it("shows account details and working preference switches", () => {
    renderProfilePage();

    expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
    expect(screen.getByText("ada@example.com")).toBeInTheDocument();
    expect(screen.getByLabelText("Account profile")).toContainElement(
      screen.getByRole("img", { name: "Ada Lovelace avatar" }),
    );

    const darkModeSwitch = screen.getByRole("switch", { name: /Dark mode/ });
    expect(darkModeSwitch).toHaveAttribute("aria-checked", "false");
    fireEvent.click(darkModeSwitch);
    expect(darkModeSwitch).toHaveAttribute("aria-checked", "true");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });

  it("saves profile edits through the auth context", () => {
    renderProfilePage();

    fireEvent.click(screen.getByRole("button", { name: /Edit profile/ }));
    fireEvent.change(screen.getByLabelText("Name"), {
      target: { value: "Ada Byron" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));

    expect(screen.getByText("Ada Byron")).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem("todo.user")).name).toBe(
      "Ada Byron",
    );
  });

  it("confirms sign out and redirects to login", () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    renderProfilePage();

    fireEvent.click(screen.getByRole("button", { name: "Sign out" }));

    expect(window.confirm).toHaveBeenCalled();
    expect(screen.getByText("Login page")).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem("todo.user"))).toBeNull();
  });
});
