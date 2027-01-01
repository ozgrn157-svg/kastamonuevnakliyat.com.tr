import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "ylc.db");

declare global {
  var __ylcDb: DatabaseSync | undefined;
}

function init(): DatabaseSync {
  fs.mkdirSync(DATA_DIR, { recursive: true });

  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec(`
    CREATE TABLE IF NOT EXISTS quotes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      origin_city TEXT NOT NULL,
      destination_city TEXT NOT NULL,
      move_type TEXT NOT NULL,
      move_date TEXT NOT NULL DEFAULT '',
      origin_floor TEXT NOT NULL DEFAULT '',
      dest_floor TEXT NOT NULL DEFAULT '',
      elevator TEXT NOT NULL DEFAULT '',
      details TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL
    );
  `);
  return db;
}

export function getDb(): DatabaseSync {
  if (!globalThis.__ylcDb) {
    globalThis.__ylcDb = init();
  }
  return globalThis.__ylcDb;
}
