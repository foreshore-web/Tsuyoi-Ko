import { defaultContent, type Content } from './defaults';

// Kept on globalThis so a dev-server reload of this file doesn't lose the open database.
const g = globalThis as unknown as { __tkdb: DurableObjectStorage };

/** The Durable Object's SQLite, called the way better-sqlite3 is: synchronous, one connection. */
export const db = {
  prepare(sql: string) {
    let pluck = false;
    const rows = (args: unknown[]) => {
      const out = g.__tkdb.sql.exec(sql, ...args).toArray();
      return pluck ? out.map((r) => Object.values(r)[0]) : out;
    };
    const stmt = {
      pluck() { pluck = true; return stmt; },
      all: (...args: unknown[]) => rows(args) as unknown[],
      get: (...args: unknown[]) => rows(args)[0] as unknown,
      run(...args: unknown[]) {
        rows(args);
        return g.__tkdb.sql.exec('SELECT last_insert_rowid() lastInsertRowid, changes() changes').one() as { lastInsertRowid: number; changes: number };
      },
    };
    return stmt;
  },
  exec(sql: string) { g.__tkdb.sql.exec(sql); },
  transaction: <T>(fn: () => T) => () => g.__tkdb.transactionSync(fn),
};

export function openDatabase(storage: DurableObjectStorage) {
  g.__tkdb = storage;
  db.exec(`
CREATE TABLE IF NOT EXISTS content (key TEXT PRIMARY KEY, json TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS images (id TEXT PRIMARY KEY, width INTEGER NOT NULL, height INTEGER NOT NULL, widths TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS image_files (name TEXT PRIMARY KEY, data BLOB NOT NULL);
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL, password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin','staff')), can_see_payments INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  is_super INTEGER NOT NULL DEFAULT 0, sections TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS auth_sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS families (
  id INTEGER PRIMARY KEY, parent_name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '', source TEXT NOT NULL DEFAULT 'web', demo INTEGER NOT NULL DEFAULT 0,
  archived INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY, family_id INTEGER NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  first_name TEXT NOT NULL, age INTEGER NOT NULL, program_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'trial' CHECK (status IN ('trial','active','inactive')),
  belt TEXT NOT NULL DEFAULT 'White', notes TEXT NOT NULL DEFAULT '',
  coach_id INTEGER REFERENCES users(id) ON DELETE SET NULL, archived INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS enrollments (student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE, session_id TEXT NOT NULL, PRIMARY KEY (student_id, session_id));
CREATE TABLE IF NOT EXISTS trials (
  id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  session_id TEXT NOT NULL, date TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS payments (
  id INTEGER PRIMARY KEY, family_id INTEGER NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  amount_cents INTEGER NOT NULL, period TEXT NOT NULL, paid_on TEXT NOT NULL, method TEXT NOT NULL DEFAULT 'e-transfer',
  note TEXT NOT NULL DEFAULT '', recorded_by INTEGER REFERENCES users(id), created_at TEXT NOT NULL DEFAULT (datetime('now')));
CREATE TABLE IF NOT EXISTS email_log (
  id INTEGER PRIMARY KEY, family_id INTEGER REFERENCES families(id) ON DELETE SET NULL, to_addr TEXT NOT NULL,
  subject TEXT NOT NULL, body TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'logged', created_at TEXT NOT NULL DEFAULT (datetime('now')));
`);
}

/* ---------- Content ---------- */

export type SectionKey = keyof Content;

export function getContent(): Content {
  const rows = db.prepare('SELECT key, json FROM content').all() as { key: string; json: string }[];
  const merged: Record<string, unknown> = structuredClone(defaultContent);
  for (const r of rows) {
    if (r.key in merged) merged[r.key] = { ...(merged[r.key] as object), ...JSON.parse(r.json) };
  }
  return merged as Content;
}

export function setSection(key: SectionKey, value: unknown) {
  db.prepare(`INSERT INTO content (key, json, updated_at) VALUES (?, ?, datetime('now'))
    ON CONFLICT(key) DO UPDATE SET json = excluded.json, updated_at = excluded.updated_at`).run(key, JSON.stringify(value));
}

export function resetSection(key: SectionKey) {
  db.prepare('DELETE FROM content WHERE key = ?').run(key);
}
