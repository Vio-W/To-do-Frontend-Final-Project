import { useState } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthProvider, type AuthResult } from "./AuthContext";
import { useAuth } from "../hooks/useAuth";

function AuthHarness() {
  const { user, signUp, signIn, signOut } = useAuth();
  const [message, setMessage] = useState("");

  function showResult(result: AuthResult) {
    setMessage(result.ok ? "Success" : result.error);
  }

  return (
    <div>
      <p data-testid="current-user">{user?.email ?? "Signed out"}</p>
      <p role="status">{message}</p>
      <button
        type="button"
        onClick={() => showResult(signUp("Demo User", "demo@example.com", "secret1"))}
      >
        Sign up
      </button>
      <button type="button" onClick={signOut}>
        Sign out
      </button>
      <button
        type="button"
        onClick={() => showResult(signIn("demo@example.com", "secret1"))}
      >
        Sign in
      </button>
      <button
        type="button"
        onClick={() => showResult(signIn("demo@example.com", "incorrect"))}
      >
        Sign in with wrong password
      </button>
      <button
        type="button"
        onClick={() => showResult(signUp("Another User", "DEMO@example.com", "secret2"))}
      >
        Sign up with duplicate email
      </button>
    </div>
  );
}

describe("AuthContext", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("supports signup, signout, and signin with the saved account", async () => {
    const user = userEvent.setup();
    render(
      <AuthProvider>
        <AuthHarness />
      </AuthProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Sign up" }));
    expect(await screen.findByText("demo@example.com")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Sign up with duplicate email" }),
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "Email already registered.",
    );

    await user.click(screen.getByRole("button", { name: "Sign out" }));
    await waitFor(() => {
      expect(screen.getByTestId("current-user")).toHaveTextContent("Signed out");
    });

    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("demo@example.com")).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Sign in with wrong password" }),
    );
    expect(screen.getByRole("status")).toHaveTextContent(
      "Wrong email or password.",
    );
  });
});
