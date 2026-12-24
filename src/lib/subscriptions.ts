import "server-only";
import type { Plan } from "@/data/site";
import { getDb } from "./db";

export interface Subscription {
  planId: string;
  planName: string;
  startedAt: number;
  expiresAt: number;
}

type PlanRow = Omit<Plan, "products" | "extras" | "highlighted"> & {
  products: string;
  extras: string;
  highlighted: number;
};

export function listPlans(): Plan[] {
  const rows = getDb()
    .prepare<[], PlanRow>(
      `SELECT id, name, price_npr AS priceNpr, audience, servers, users, support,
              response_time AS responseTime, products, extras, highlighted
       FROM plans ORDER BY position`,
    )
    .all();
  return rows.map((row) => ({
    ...row,
    products: JSON.parse(row.products),
    extras: JSON.parse(row.extras),
    highlighted: row.highlighted === 1,
  }));
}

/** The user's subscription if it is active and has not expired. */
export function getActiveSubscription(userId: number): Subscription | null {
  const row = getDb()
    .prepare<[number, number], Subscription>(
      `SELECT plans.id AS planId, plans.name AS planName,
              subscriptions.started_at AS startedAt, subscriptions.expires_at AS expiresAt
       FROM subscriptions JOIN plans ON plans.id = subscriptions.plan_id
       WHERE subscriptions.user_id = ? AND subscriptions.status = 'active' AND subscriptions.expires_at > ?`,
    )
    .get(userId, Date.now());
  return row ?? null;
}

export function cancelSubscription(userId: number) {
  getDb()
    .prepare("UPDATE subscriptions SET status = 'cancelled', cancelled_at = ? WHERE user_id = ? AND status = 'active'")
    .run(Date.now(), userId);
}

/** Starts a one-year subscription, replacing any current one. Returns false for an unknown plan. */
export function choosePlan(userId: number, planId: string): boolean {
  const db = getDb();
  return db
    .transaction(() => {
      if (!db.prepare("SELECT 1 FROM plans WHERE id = ?").get(planId)) return false;
      if (getActiveSubscription(userId)?.planId === planId) return true;

      cancelSubscription(userId);
      const start = new Date();
      const end = new Date(start);
      end.setFullYear(end.getFullYear() + 1);
      db.prepare(
        "INSERT INTO subscriptions (user_id, plan_id, status, started_at, expires_at) VALUES (?, ?, 'active', ?, ?)",
      ).run(userId, planId, start.getTime(), end.getTime());
      return true;
    })
    .immediate();
}
