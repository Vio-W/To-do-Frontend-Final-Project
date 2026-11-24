import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { ProtectedRoute } from "./ProtectedRoute";

function renderProtectedRoute(initialPath: string) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<p>Login screen</p>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/private" element={<p>Protected screen</p>} />
          </Route>
        </Routes>
      </AuthProvider>
    </MemoryRouter>,
  );
}

describe("ProtectedRoute", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("redirects signed-out visitors to login", () => {
    renderProtectedRoute("/private");

    expect(screen.getByText("Login screen")).toBeInTheDocument();
    expect(screen.queryByText("Protected screen")).not.toBeInTheDocument();
  });

  it("shows protected content to a signed-in user", () => {
    window.localStorage.setItem(
      "todo.user",
      JSON.stringify({
        id: "demo-user",
        name: "Demo User",
        email: "demo@example.com",
      }),
    );

    renderProtectedRoute("/private");

    expect(screen.getByText("Protected screen")).toBeInTheDocument();
  });
});
