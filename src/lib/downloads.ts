import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Download } from "@/data/site";
import { getDb } from "./db";

const COLUMNS = "id, name, description, version, released, filename";

export function listDownloads(): Download[] {
  return getDb().prepare<[], Download>(`SELECT ${COLUMNS} FROM downloads ORDER BY position`).all();
}

export function getDownload(id: string): Download | null {
  return getDb().prepare<[string], Download>(`SELECT ${COLUMNS} FROM downloads WHERE id = ?`).get(id) ?? null;
}

/** Files live outside public/, so the only way to reach them is the checked API route. */
export function readDownloadFile(filename: string) {
  return readFile(path.join(/* turbopackIgnore: true */ process.cwd(), "download-files", path.basename(filename)));
}
