"use client";

import { useActionState } from "react";
import type { AuthFormState } from "@/app/actions";
import { buttonClass } from "./ui";

type AuthAction = (state: AuthFormState, formData: FormData) => Promise<AuthFormState>;
type FieldName = "name" | "email" | "password";

export function AuthForm({ mode, action, next }: { mode: "signup" | "login"; action: AuthAction; next?: string }) {
  const [state, formAction, pending] = useActionState(action, {});
  const isSignup = mode === "signup";

  const field = (name: FieldName, label: string, props: React.ComponentProps<"input">, hint?: string) => {
    const error = state.errors?.[name];
    const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ");
    return (
      <div>
        <label htmlFor={name} className="text-small font-semibold text-ink-900">
          {label}
        </label>
        {hint ? (
          <p id={`${name}-hint`} className="text-small text-ink-500">
            {hint}
          </p>
        ) : null}
        <input
          id={name}
          name={name}
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={`mt-1.5 block w-full rounded-md border bg-white px-3 py-2.5 text-body text-ink-900 focus:outline-2 focus:outline-offset-0 focus:outline-accent-600 ${
            error ? "border-red-700" : "border-ink-300"
          }`}
          {...props}
        />
        {error ? (
          <p id={`${name}-error`} className="mt-1.5 text-small font-medium text-red-700">
            {error}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <form action={formAction} className="space-y-5">
      <div aria-live="polite">
        {state.message ? (
          <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-small font-medium text-red-800">
            {state.message}
          </p>
        ) : null}
      </div>
      {next ? <input type="hidden" name="next" value={next} /> : null}
      {isSignup
        ? field("name", "Name", { autoComplete: "name", minLength: 2, maxLength: 80, defaultValue: state.values?.name })
        : null}
      {field("email", "Email", {
        type: "email",
        autoComplete: "email",
        maxLength: 254,
        defaultValue: state.values?.email,
      })}
      {field(
        "password",
        "Password",
        {
          type: "password",
          autoComplete: isSignup ? "new-password" : "current-password",
          minLength: isSignup ? 8 : undefined,
          maxLength: 128,
        },
        isSignup ? "At least 8 characters. Make one up for this site." : undefined,
      )}
      <button type="submit" disabled={pending} className={buttonClass("primary", "w-full disabled:opacity-60")}>
        {isSignup ? "Create account" : "Log in"}
      </button>
    </form>
  );
}
