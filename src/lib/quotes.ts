import { getDb } from "./db";

export type QuoteRow = {
  id: number;
  full_name: string;
  phone: string;
  origin_city: string;
  destination_city: string;
  move_type: string;
  move_date: string;
  origin_floor: string;
  dest_floor: string;
  elevator: string;
  details: string;
  status: string;
  created_at: string;
};

export type QuoteInput = {
  full_name: string;
  phone: string;
  origin_city: string;
  destination_city: string;
  move_type: string;
  move_date: string;
  origin_floor: string;
  dest_floor: string;
  elevator: string;
  details: string;
};

export function createQuote(input: QuoteInput): number {
  const db = getDb();
  const res = db
    .prepare(
      `INSERT INTO quotes (full_name, phone, origin_city, destination_city, move_type, move_date, origin_floor, dest_floor, elevator, details, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)`
    )
    .run(
      input.full_name,
      input.phone,
      input.origin_city,
      input.destination_city,
      input.move_type,
      input.move_date,
      input.origin_floor,
      input.dest_floor,
      input.elevator,
      input.details,
      new Date().toISOString()
    );
  return Number(res.lastInsertRowid);
}

export function listQuotes(): QuoteRow[] {
  return getDb()
    .prepare(
      `SELECT id, full_name, phone, origin_city, destination_city, move_type, move_date, origin_floor, dest_floor, elevator, details, status, created_at
       FROM quotes ORDER BY created_at DESC`
    )
    .all() as unknown as QuoteRow[];
}

export function getQuote(id: number): QuoteRow | null {
  return (
    (getDb()
      .prepare(
        `SELECT id, full_name, phone, origin_city, destination_city, move_type, move_date, origin_floor, dest_floor, elevator, details, status, created_at
         FROM quotes WHERE id = ?`
      )
      .get(id) as unknown as QuoteRow | undefined) ?? null
  );
}

export function updateQuoteStatus(id: number, status: string): boolean {
  const allowed = ["new", "contacted", "closed"];
  if (!allowed.includes(status)) return false;
  const r = getDb().prepare(`UPDATE quotes SET status = ? WHERE id = ?`).run(status, id);
  return Number(r.changes) > 0;
}

export function getAdminStats() {
  const db = getDb();
  const total = db.prepare(`SELECT COUNT(*) AS c FROM quotes`).get() as { c: number };
  const newQuotes = db.prepare(`SELECT COUNT(*) AS c FROM quotes WHERE status = 'new'`).get() as { c: number };
  const contacted = db.prepare(`SELECT COUNT(*) AS c FROM quotes WHERE status = 'contacted'`).get() as { c: number };
  const closed = db.prepare(`SELECT COUNT(*) AS c FROM quotes WHERE status = 'closed'`).get() as { c: number };
  const recentQuotes = db
    .prepare(
      `SELECT id, full_name, phone, origin_city, destination_city, move_type, move_date, origin_floor, dest_floor, elevator, details, status, created_at
       FROM quotes ORDER BY created_at DESC LIMIT 6`
    )
    .all() as unknown as QuoteRow[];
  return {
    quotes: total.c,
    newQuotes: newQuotes.c,
    contacted: contacted.c,
    closed: closed.c,
    recentQuotes,
  };
}
