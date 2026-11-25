import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { AuthProvider } from "./AuthContext";
import { useAuth } from "../hooks/useAuth";

function wrapper({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}

describe("AuthContext", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("creates an account and user with normalized details and optional phone", () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    let response;

    act(() => {
      response = result.current.signUp(
        "  Ada Lovelace ",
        " ADA@example.com ",
        "secret1",
        " +855 123 ",
      );
    });

    expect(response).toEqual({ ok: true });
    expect(result.current.user).toMatchObject({
      name: "Ada Lovelace",
      email: "ada@example.com",
      phone: "+855 123",
    });
    expect(JSON.parse(window.localStorage.getItem("todo.accounts"))[0]).toMatchObject({
      email: "ada@example.com",
      password: "secret1",
      phone: "+855 123",
    });
  });

  it("rejects invalid signup details and duplicate emails", () => {
    window.localStorage.setItem(
      "todo.accounts",
      JSON.stringify([
        {
          id: "existing",
          name: "Ada",
          email: "ada@example.com",
          password: "secret1",
        },
      ]),
    );
    const { result } = renderHook(() => useAuth(), { wrapper });

    let invalidEmailResponse;
    let duplicateResponse;
    act(() => {
      invalidEmailResponse = result.current.signUp(
        "Ada",
        "not-an-email",
        "secret1",
      );
      duplicateResponse = result.current.signUp(
        "Other Ada",
        "ADA@example.com",
        "secret1",
      );
    });

    expect(invalidEmailResponse).toMatchObject({ ok: false });
    expect(duplicateResponse).toEqual({
      ok: false,
      error: "Email already registered.",
    });
    expect(result.current.user).toBeNull();
  });

  it("signs in with normalized email and rejects incorrect credentials", () => {
    window.localStorage.setItem(
      "todo.accounts",
      JSON.stringify([
        {
          id: "account-1",
          name: "Ada",
          email: "ada@example.com",
          password: "secret1",
          phone: "+855 123",
        },
      ]),
    );
    const { result } = renderHook(() => useAuth(), { wrapper });

    let failedResponse;
    act(() => {
      failedResponse = result.current.signIn("ada@example.com", "incorrect");
    });

    expect(failedResponse).toEqual({
      ok: false,
      error: "Wrong email or password.",
    });
    expect(result.current.user).toBeNull();

    let successfulResponse;
    act(() => {
      successfulResponse = result.current.signIn(" ADA@example.com ", "secret1");
    });

    expect(successfulResponse).toEqual({ ok: true });
    expect(result.current.user).toMatchObject({
      id: "account-1",
      email: "ada@example.com",
      phone: "+855 123",
    });
  });
});
