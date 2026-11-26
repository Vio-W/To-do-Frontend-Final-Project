import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function AppleIcon() {
  return (
    <svg
      viewBox="0 0 814 1000"
      className="h-10 w-10"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z" />
    </svg>
  );
}

export function SignupPage() {
  const { user, signUp } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const [agreedToTerms, setAgreedToTerms] = useState(false);

  if (user) return <Navigate to="/" replace />;

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Complete all fields.");
      return;
    }

    if (!emailPattern.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreedToTerms) {
      setError("Please accept the Terms of Service and Privacy Policy.");
      return;
    }

    const result = signUp(name, email, password);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    navigate("/", { replace: true });
  }

  const inputClass =
    "h-11 rounded-xl border-neutral-300 bg-white px-4 text-base " +
    "focus-visible:border-black focus-visible:ring-2 focus-visible:ring-black/15";

  return (
    <main className="grid min-h-dvh bg-white text-black lg:grid-cols-2">
      {/* Brand panel: large screens only */}
      <aside
        className="hidden flex-col justify-between bg-black p-12 text-white lg:flex xl:p-16"
        aria-hidden="true"
      >
        <div className="flex items-center gap-3 text-2xl font-extrabold tracking-tight">
          <svg
            viewBox="0 0 100 100"
            className="size-10"
            fill="none"
            stroke="currentColor"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M30 80V36L56 58M70 64V20" />
          </svg>
          Nudge
        </div>

        <div>
          <p className="max-w-md text-4xl font-extrabold leading-tight tracking-tight xl:text-5xl">
            A small push to start your next task.
          </p>
          <p className="mt-4 max-w-sm text-base text-white/60">
            Plan your day, one task at a time.
          </p>
        </div>

        <p className="text-sm text-white/40">
          © {new Date().getFullYear()} Nudge
        </p>
      </aside>

      {/* Form */}
      <section className="flex flex-col px-8 pb-4 pt-4 sm:px-10 lg:justify-center">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center lg:justify-center lg:flex-none">
          <img
            src="/nudge-icon.svg"
            alt="Nudge"
            className="mt-18 mb-4 size-10 self-center rounded-xl lg:hidden"
          />

          <header className="mt-2 lg:mt-0">
            <h1 className="mt-0 sm:mt-5 text-2xl text-center font-extrabold tracking-tight sm:text-4xl">
              Create your account
            </h1>
            <p className="mb-5 mt-2 text-center text-sm text-neutral-600 sm:text-base">
              Set up your account and get started with Nudge.
            </p>
          </header>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-2 flex flex-col gap-3 sm:mt-6 sm:gap-4"
          >
            <div className="grid gap-2">
              <Label
                htmlFor="signup-name"
                className="text-xs font-semibold sm:text-sm"
              >
                Name
              </Label>
              <Input
                id="signup-name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={inputClass}
                required
              />
            </div>

            <div className="grid gap-2">
              <Label
                htmlFor="signup-email"
                className="text-xs font-semibold sm:text-sm"
              >
                Email
              </Label>
              <Input
                id="signup-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="example@email.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={inputClass}
                required
              />
            </div>

            <div className="grid gap-2">
              <Label
                htmlFor="signup-password"
                className="text-xs font-semibold sm:text-sm"
              >
                Password
              </Label>

              <div className="relative">
                <Input
                  id="signup-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className={`${inputClass} pr-12`}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-neutral-600 hover:bg-neutral-100"
                >
                  {showPassword ? (
                    <EyeOff className="size-5" />
                  ) : (
                    <Eye className="size-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="grid gap-2">
              <Label
                htmlFor="signup-confirm-password"
                className="text-xs font-semibold sm:text-sm"
              >
                Confirm password
              </Label>

              <div className="relative">
                <Input
                  id="signup-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  className={`${inputClass} pr-12`}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-1 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full text-neutral-600 hover:bg-neutral-100"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="size-5" />
                  ) : (
                    <Eye className="size-5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                aria-live="polite"
                className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <div className="flex items-start gap-2 mt-2">
              <Checkbox
                id="terms"
                checked={agreedToTerms}
                onCheckedChange={(checked) =>
                  setAgreedToTerms(checked === true)
                }
                className="mt-0.5"
              />

              <Label
                htmlFor="terms"
                className="inline text-xs leading-relaxed text-neutral-600"
              >
                I hereby confirm that I have read and agree with the{" "}
                <Link
                  to="/terms"
                  className="font-semibold text-black underline underline-offset-4"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  to="/privacy"
                  className="font-semibold text-black underline underline-offset-4"
                >
                  Privacy Policy
                </Link>
                .
              </Label>
            </div>

            <Button
              type="submit"
              className="h-12 w-full rounded-full bg-black text-sm font-semibold text-white hover:bg-black/85 sm:text-base"
            >
              Create account
            </Button>

            <div
              className="my-3 flex items-center gap-4 text-xs text-neutral-500 sm:my-4 sm:text-sm"
              role="separator"
            >
              <span className="h-px flex-1 bg-neutral-200" />
              or sign up with
              <span className="h-px flex-1 bg-neutral-200" />
            </div>

            <div className="flex justify-center gap-4">
              <Button
                type="button"
                variant="outline"
                className="size-12 rounded-full border-neutral-300 bg-white text-black hover:bg-neutral-100"
                aria-label="Sign up with Apple"
              >
                <AppleIcon />
              </Button>

              <Button
                type="button"
                variant="outline"
                className="size-12 rounded-full border-neutral-300 bg-white text-black hover:bg-neutral-100"
                aria-label="Sign up with Google"
              >
                <img src="/google.svg" alt="" className="size-5" />
              </Button>
            </div>
          </form>

          <p className="mt-2 pt-3 text-center text-sm text-neutral-600 lg:mt-8 lg:pt-0">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-black underline underline-offset-4"
            >
              Log in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
