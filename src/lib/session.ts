import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { cache } from "react";
import { getDb } from "./db";

const COOKIE_NAME = "ace_session";
const SESSION_SECONDS = 7 * 24 * 60 * 60;

export interface User {
  id: number;
  name: string;
  email: string;
}

/** Only this hash is stored, so a leaked database does not contain usable sessions. */
function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

/** Creates a session and sets its cookie. Call from a server action. */
export async function startSession(userId: number) {
  await endSession();

  const db = getDb();
  const now = Date.now();
  const token = randomBytes(32).toString("base64url");
  db.prepare("DELETE FROM sessions WHERE expires_at <= ?").run(now);
  db.prepare("INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)").run(
    hashToken(token),
    userId,
    now,
    now + SESSION_SECONDS * 1000,
  );

  (await cookies()).set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.APP_ORIGIN?.startsWith("https://") ?? false,
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

/** Deletes the current session from the database and the browser. */
export async function endSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return;
  getDb().prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashToken(token));
  cookieStore.delete(COOKIE_NAME);
}

/** The logged-in user, or null. Looked up once per request. */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;
  const user = getDb()
    .prepare<[string, number], User>(
      `SELECT users.id, users.name, users.email
       FROM sessions JOIN users ON users.id = sessions.user_id
       WHERE sessions.token_hash = ? AND sessions.expires_at > ?`,
    )
    .get(hashToken(token), Date.now());
  return user ?? null;
});
