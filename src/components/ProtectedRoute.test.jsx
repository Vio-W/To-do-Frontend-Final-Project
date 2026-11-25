import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import { ProtectedRoute } from "./ProtectedRoute";

function CurrentPath() {
  const location = useLocation();
  return <span data-testid="current-path">{location.pathname}</span>;
}

function renderPrivateRoute(user) {
  window.localStorage.clear();
  if (user) {
    window.localStorage.setItem("todo.user", JSON.stringify(user));
  }

  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={["/private"]}>
        <Routes>
          <Route path="/login" element={<p>Login page</p>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/private" element={<p>Private page</p>} />
          </Route>
        </Routes>
        <CurrentPath />
      </MemoryRouter>
    </AuthProvider>,
  );
}

describe("ProtectedRoute", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("redirects a signed-out visitor to login", () => {
    renderPrivateRoute(null);

    expect(screen.getByText("Login page")).toBeInTheDocument();
    expect(screen.getByTestId("current-path")).toHaveTextContent("/login");
  });

  it("renders the protected page for a signed-in user", () => {
    renderPrivateRoute({
      id: "user-1",
      name: "Ada",
      email: "ada@example.com",
    });

    expect(screen.getByText("Private page")).toBeInTheDocument();
    expect(screen.getByTestId("current-path")).toHaveTextContent("/private");
  });
});
