import "server-only";
import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { downloads, plans } from "@/data/site";

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY,
    name          TEXT NOT NULL,
    email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    created_at    INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS sessions_expires_at ON sessions(expires_at);

  CREATE TABLE IF NOT EXISTS plans (
    id            TEXT PRIMARY KEY,
    name          TEXT NOT NULL,
    price_npr     INTEGER NOT NULL,
    audience      TEXT NOT NULL,
    servers       TEXT NOT NULL,
    users         TEXT NOT NULL,
    support       TEXT NOT NULL,
    response_time TEXT NOT NULL,
    products      TEXT NOT NULL, -- JSON array of product ids
    extras        TEXT NOT NULL, -- JSON array of strings
    highlighted   INTEGER NOT NULL DEFAULT 0,
    position      INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS subscriptions (
    id           INTEGER PRIMARY KEY,
    user_id      INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    plan_id      TEXT NOT NULL REFERENCES plans(id),
    status       TEXT NOT NULL CHECK (status IN ('active', 'cancelled')),
    started_at   INTEGER NOT NULL,
    expires_at   INTEGER NOT NULL,
    cancelled_at INTEGER
  );
  -- A user can have many past subscriptions but only one active one.
  CREATE UNIQUE INDEX IF NOT EXISTS subscriptions_one_active
    ON subscriptions(user_id) WHERE status = 'active';

  CREATE TABLE IF NOT EXISTS downloads (
    id          TEXT PRIMARY KEY,
    name        TEXT NOT NULL,
    description TEXT NOT NULL,
    version     TEXT NOT NULL,
    released    TEXT NOT NULL,
    filename    TEXT NOT NULL,
    position    INTEGER NOT NULL
  );
`;

/**
 * Fills plans and downloads from src/data/site.ts. Existing rows are updated,
 * so edited prices or versions reach a database that already has accounts.
 */
function seed(db: Database.Database) {
  const upsertPlan = db.prepare(`
    INSERT INTO plans (id, name, price_npr, audience, servers, users, support, response_time,
                       products, extras, highlighted, position)
    VALUES (@id, @name, @priceNpr, @audience, @servers, @users, @support, @responseTime,
            @products, @extras, @highlighted, @position)
    ON CONFLICT(id) DO UPDATE SET
      name = excluded.name, price_npr = excluded.price_npr, audience = excluded.audience,
      servers = excluded.servers, users = excluded.users, support = excluded.support,
      response_time = excluded.response_time, products = excluded.products,
      extras = excluded.extras, highlighted = excluded.highlighted, position = excluded.position
  `);
  plans.forEach((plan, position) =>
    upsertPlan.run({
      ...plan,
      products: JSON.stringify(plan.products),
      extras: JSON.stringify(plan.extras),
      highlighted: plan.highlighted ? 1 : 0,
      position,
    }),
  );

  const upsertDownload = db.prepare(`
    INSERT INTO downloads (id, name, description, version, released, filename, position)
    VALUES (@id, @name, @description, @version, @released, @filename, @position)
    ON CONFLICT(id) DO UPDATE SET
      name = excluded.name, description = excluded.description, version = excluded.version,
      released = excluded.released, filename = excluded.filename, position = excluded.position
  `);
  downloads.forEach((download, position) => upsertDownload.run({ ...download, position }));
}

function open() {
  if (process.env.NEXT_PHASE === "phase-production-build") {
    throw new Error("The database must not be opened during next build.");
  }
  const file = path.resolve(/* turbopackIgnore: true */ process.cwd(), process.env.DATABASE_PATH ?? "./data/ace.db");
  mkdirSync(path.dirname(file), { recursive: true });

  const db = new Database(file);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.transaction(() => {
    db.exec(SCHEMA);
    seed(db);
  }).immediate();
  return db;
}

// Kept on globalThis so hot reloads in development reuse one connection.
const store = globalThis as typeof globalThis & { aceDb?: Database.Database };

/** Opens the database on first use, creating and seeding the tables. */
export function getDb(): Database.Database {
  return (store.aceDb ??= open());
}
