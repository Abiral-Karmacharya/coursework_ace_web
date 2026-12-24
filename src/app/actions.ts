"use server";

import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { endSession, getCurrentUser, startSession } from "@/lib/session";
import { cancelSubscription, choosePlan } from "@/lib/subscriptions";

export interface AuthFormState {
  /** Problem with the whole form, such as a wrong password. */
  message?: string;
  errors?: { name?: string; email?: string; password?: string };
  /** Sent back so the form keeps what was typed. Never includes the password. */
  values?: { name?: string; email?: string };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 128;

function text(formData: FormData, field: string) {
  const value = formData.get(field);
  return typeof value === "string" ? value : "";
}

/** Only known pages are allowed, so a crafted link cannot redirect to another site. */
function nextPage(formData: FormData) {
  return text(formData, "next") === "/downloads" ? "/downloads" : "/subscriptions";
}

export async function signup(_state: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const name = text(formData, "name").trim();
  const email = text(formData, "email").trim().toLowerCase();
  const password = text(formData, "password");
  const values = { name, email };

  const errors: AuthFormState["errors"] = {};
  if (name.length < 2 || name.length > 80) errors.name = "Enter a name between 2 and 80 characters.";
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) errors.email = "Enter an email address like name@example.com.";
  if (password.length < PASSWORD_MIN || password.length > PASSWORD_MAX) {
    errors.password = `Use a password between ${PASSWORD_MIN} and ${PASSWORD_MAX} characters.`;
  }
  if (Object.keys(errors).length > 0) return { errors, values };

  const passwordHash = await hashPassword(password);
  const result = getDb()
    .prepare(
      "INSERT INTO users (name, email, password_hash, created_at) VALUES (?, ?, ?, ?) ON CONFLICT(email) DO NOTHING",
    )
    .run(name, email, passwordHash, Date.now());
  if (result.changes === 0) {
    return { errors: { email: "An account with this email already exists." }, values };
  }

  await startSession(Number(result.lastInsertRowid));
  redirect(nextPage(formData));
}

// Checked when the email is unknown, so both cases take the same time and the
// response does not reveal which emails have accounts.
let dummyHash: Promise<string> | undefined;

export async function login(_state: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = text(formData, "email").trim().toLowerCase();
  const password = text(formData, "password");
  const values = { email };

  const errors: AuthFormState["errors"] = {};
  if (!email || email.length > 254) errors.email = "Enter your email address.";
  if (!password) errors.password = "Enter your password.";
  if (Object.keys(errors).length > 0) return { errors, values };

  const failed = { message: "Email or password is incorrect.", values };
  if (password.length > PASSWORD_MAX) return failed;

  const user = getDb()
    .prepare<[string], { id: number; password_hash: string }>("SELECT id, password_hash FROM users WHERE email = ?")
    .get(email);
  const matches = await verifyPassword(
    password,
    user?.password_hash ?? (await (dummyHash ??= hashPassword("no such account"))),
  );
  if (!user || !matches) return failed;

  await startSession(user.id);
  redirect(nextPage(formData));
}

export async function logout() {
  await endSession();
  redirect("/");
}

export async function choosePlanAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  choosePlan(user.id, text(formData, "plan"));
  redirect("/subscriptions");
}

export async function cancelSubscriptionAction() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  cancelSubscription(user.id);
  redirect("/subscriptions");
}
