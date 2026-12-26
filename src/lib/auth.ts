import crypto from 'node:crypto';
import type { AstroCookies } from 'astro';
import { db } from './db';

export interface User { id: number; email: string; name: string; role: 'admin' | 'staff'; can_see_payments: number; active: number; is_super: number; sections: string }

const COOKIE = 'tk_session';
const DAY = 86_400_000;

export function hashPassword(pw: string) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(pw, salt, 64);
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
}

export function verifyPassword(pw: string, stored: string) {
  const [, saltHex, hashHex] = stored.split('$');
  if (!saltHex || !hashHex) return false;
  const hash = crypto.scryptSync(pw, Buffer.from(saltHex, 'hex'), 64);
  return crypto.timingSafeEqual(hash, Buffer.from(hashHex, 'hex'));
}

export function canSeePayments(u: User | null | undefined) {
  return !!u && (u.role === 'admin' || u.can_see_payments === 1);
}

/* Simple per-email lockout against password guessing. */
const attempts = new Map<string, { n: number; until: number }>();
export function loginBlocked(email: string) {
  const a = attempts.get(email);
  return !!a && a.until > Date.now();
}
function noteFailure(email: string) {
  const a = attempts.get(email) ?? { n: 0, until: 0 };
  a.n += 1;
  if (a.n >= 5) { a.until = Date.now() + 10 * 60_000; a.n = 0; }
  attempts.set(email, a);
}

export function login(email: string, password: string, cookies: AstroCookies, secure: boolean): User | null {
  const key = email.trim().toLowerCase();
  const row = db.prepare('SELECT * FROM users WHERE email = ? AND active = 1').get(key) as (User & { password_hash: string }) | undefined;
  if (!row || !verifyPassword(password, row.password_hash)) { noteFailure(key); return null; }
  attempts.delete(key);
  const token = crypto.randomBytes(32).toString('hex');
  db.prepare('INSERT INTO auth_sessions (token, user_id, expires_at) VALUES (?, ?, ?)').run(token, row.id, Date.now() + 14 * DAY);
  cookies.set(COOKIE, token, { path: '/', httpOnly: true, sameSite: 'lax', secure, maxAge: 14 * 86_400 });
  const { password_hash: _ph, ...user } = row;
  return user;
}

export function currentUser(cookies: AstroCookies): User | null {
  const token = cookies.get(COOKIE)?.value;
  if (!token) return null;
  const row = db.prepare(`SELECT u.id, u.email, u.name, u.role, u.can_see_payments, u.active, u.is_super, u.sections FROM auth_sessions s
    JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires_at > ? AND u.active = 1`).get(token, Date.now()) as User | undefined;
  return row ?? null;
}

export function logout(cookies: AstroCookies) {
  const token = cookies.get(COOKIE)?.value;
  if (token) db.prepare('DELETE FROM auth_sessions WHERE token = ?').run(token);
  cookies.delete(COOKIE, { path: '/' });
}
