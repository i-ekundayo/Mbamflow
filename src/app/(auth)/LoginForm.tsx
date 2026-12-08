"use client";

import { useState, useActionState } from "react";
import Link from "next/link";
import { loginForm as submitForm } from "@/utils/submitForm";

const initialState = {
  error: "",
  input: {},
};

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [state, formAction, isPending] = useActionState(
    submitForm,
    initialState,
  );

  const togglePassword = (prev: boolean) => {
    setShowPassword(!prev);
  };

  return (
    <section className="bg-background flex items-center justify-center px-5">
      <div className="flex flex-col gap-4 w-100">
        <div className="grid gap-2">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Welcome back
          </h2>
          <p className="text-muted">Log in to see your accounts.</p>
        </div>
        <form action={formAction} className="grid gap-4">
          {/* Error display */}

          {/* Form input */}
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-foreground font-semibold">
              Email
            </label>
            <input
              id="email"
              name="email"
              defaultValue={state?.formInput?.email}
              type="email"
              className="px-4 py-3 rounded-input bg-surface border border-line focus:border-foreground"
              placeholder="you@example.com"
            />
            <div
              className={`${state?.error?.email ? "flex" : "hidden"} text-danger font-semibold -mt-2`}
            >
              {state?.error?.email}
            </div>
          </div>
          <div className="flex flex-col gap-2 relative">
            <label htmlFor="password" className="text-foreground font-semibold">
              Password
            </label>
            <input
              id="password"
              name="password"
              defaultValue={state?.formInput?.password}
              type={showPassword ? "text" : "password"}
              className="px-4 py-3 rounded-input bg-surface border border-line focus:border-foreground"
              placeholder="At least 8 characters"
            />
            <p
              className="absolute bottom-0 right-0 px-4 py-3 font-bold text-muted cursor-pointer"
              onClick={() => togglePassword(showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </p>
          </div>
          <div
            className={`${state?.error?.password ? "flex" : "hidden"} text-danger font-semibold -mt-4`}
          >
            {state?.error?.password}
          </div>
          <p className="font-semibold text-primary -mt-2 text-right cursor-pointer">
            Forgot Password?
          </p>
          <button
            type="submit"
            disabled={isPending}
            className={`font-bold bg-forest hover:bg-forest-2 hover:scale-[1.01] transition-all duration-250 text-white px-4 py-3 rounded-input hover:cursor-pointer disabled:opacity-70 dark:disabled:opacity-30 `}
          >
            {isPending ? "Logging in" : "Log in"}
          </button>
        </form>
        <p className="text-muted text-center">
          New to MbamFlow?{" "}
          <Link
            href="/create-account"
            className="text-foreground font-semibold underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
};

export default LoginForm;
