import { db, getContent } from './db';
import type { Content, Session } from './defaults';
import { DAY_NAMES, fmtTime } from './format';

export { DAY_NAMES, fmtTime };

export const TZ = 'America/Halifax';

/** Current date/time in Antigonish. */
export function studioNow(at = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23',
  }).formatToParts(at).map((x) => [x.type, x.value]));
  const date = `${p.year}-${p.month}-${p.day}`;
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(String(p.weekday).slice(0, 3));
  return { date, day, minutes: Number(p.hour) * 60 + Number(p.minute) };
}

export const toMin = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };

/** Calendar math on plain YYYY-MM-DD strings (UTC noon avoids DST edges). */
export function addDays(date: string, n: number) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export function weekdayOf(date: string) { return new Date(`${date}T12:00:00Z`).getUTCDay(); }
export function fmtDate(date: string, opts: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' }) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-CA', { ...opts, timeZone: 'UTC' });
}

/** Next date (today included if the class hasn't started) a session runs. */
export function nextOccurrence(s: Session, now = studioNow()) {
  for (let i = 0; i < 8; i++) {
    const date = addDays(now.date, i);
    if (weekdayOf(date) !== s.day) continue;
    if (i === 0 && toMin(s.start) <= now.minutes) continue;
    return date;
  }
  return addDays(now.date, 7);
}

/* ---------- Billing ---------- */

export type PayState = 'paid' | 'due' | 'overdue' | 'trial' | 'none';

export function familyFee(familyId: number, c: Content = getContent()) {
  const kids = db.prepare("SELECT s.program_id FROM students s JOIN families f ON f.id = s.family_id WHERE f.id = ? AND s.status = 'active' AND s.archived = 0 AND f.archived = 0").all(familyId) as { program_id: string }[];
  const fees = kids.map((k) => c.programs.items.find((p) => p.id === k.program_id)?.monthlyFee ?? 0).sort((a, b) => b - a);
  const discount = c.pricing.siblingDiscount / 100;
  return Math.round(fees.reduce((sum, f, i) => sum + (i === 0 ? f : f * (1 - discount)), 0) * 100);
}

export function payStatus(familyId: number, c: Content = getContent()) {
  const now = studioNow();
  const period = now.date.slice(0, 7);
  const due = familyFee(familyId, c);
  const paid = (db.prepare('SELECT COALESCE(SUM(amount_cents),0) s FROM payments WHERE family_id = ? AND period = ?').get(familyId, period) as { s: number }).s;
  const last = db.prepare('SELECT paid_on, period FROM payments WHERE family_id = ? ORDER BY paid_on DESC LIMIT 1').get(familyId) as { paid_on: string; period: string } | undefined;
  let state: PayState;
  if (due === 0) {
    const anyTrial = db.prepare("SELECT 1 FROM students WHERE family_id = ? AND status = 'trial' AND archived = 0").get(familyId);
    state = anyTrial ? 'trial' : 'none';
  } else if (paid >= due) state = 'paid';
  else state = Number(now.date.slice(8, 10)) > 7 ? 'overdue' : 'due';
  return { state, due, paid, period, last };
}

export const money = (cents: number) => `$${(cents / 100).toFixed(2).replace(/\.00$/, '')}`;
export const PAY_LABEL: Record<PayState, string> = { paid: 'Paid up', due: 'Due', overdue: 'Overdue', trial: 'Trial', none: 'No plan' };

/* ---------- Templates ---------- */

export function fill(tpl: string, vars: Record<string, string>) {
  return tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}

export function joinNames(names: string[]) {
  if (names.length <= 1) return names[0] ?? '';
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/* ---------- Trial booking ---------- */

export interface KidInput { name: string; age: number; program: string; session: string }
export interface BookingInput { parent: string; email: string; phone: string; notes: string; kids: KidInput[] }

export function validateBooking(raw: unknown, c: Content): { ok: true; value: BookingInput } | { ok: false; errors: Record<string, string> } {
  const r = (raw ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const s = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max);
  const parent = s(r.parent), email = s(r.email), phone = s(r.phone, 40), notes = s(r.notes, 2000);
  if (!parent) errors.parent = 'Tell us who to contact.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Enter an email like name@example.com so we can confirm your trial.';
  const kidsRaw = Array.isArray(r.kids) ? r.kids.slice(0, 6) : [];
  if (!kidsRaw.length) errors.kids = 'Add at least one kid.';
  const kids: KidInput[] = kidsRaw.map((k: Record<string, unknown>, i: number) => {
    const name = s(k?.name, 80), age = Number(k?.age), program = s(k?.program, 40), session = s(k?.session, 60);
    if (!name) errors[`kids.${i}.name`] = 'Add your kid’s first name.';
    if (!(age >= 3 && age <= 17)) errors[`kids.${i}.age`] = 'Pick an age.';
    if (!c.programs.items.some((p) => p.id === program)) errors[`kids.${i}.program`] = 'Choose a class to try.';
    else if (!c.schedule.sessions.some((x) => x.id === session && x.program === program)) errors[`kids.${i}.session`] = 'Pick a day and time for this class.';
    return { name, age, program, session };
  });
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value: { parent, email, phone, notes, kids } };
}

export function createBooking(b: BookingInput, c: Content = getContent()) {
  const now = studioNow();
  const tx = db.transaction(() => {
    const fam = db.prepare('INSERT INTO families (parent_name, email, phone, notes) VALUES (?, ?, ?, ?)').run(b.parent, b.email.toLowerCase(), b.phone, b.notes);
    const familyId = Number(fam.lastInsertRowid);
    const lines: string[] = [];
    for (const k of b.kids) {
      const st = db.prepare("INSERT INTO students (family_id, first_name, age, program_id, status) VALUES (?, ?, ?, ?, 'trial')").run(familyId, k.name, k.age, k.program);
      const sess = c.schedule.sessions.find((x) => x.id === k.session)!;
      const date = nextOccurrence(sess, now);
      db.prepare('INSERT INTO trials (student_id, session_id, date) VALUES (?, ?, ?)').run(Number(st.lastInsertRowid), sess.id, date);
      const prog = c.programs.items.find((p) => p.id === k.program)!;
      lines.push(`• ${k.name} (${k.age}): ${prog.name}, ${fmtDate(date)} at ${fmtTime(sess.start)}`);
    }
    const firstName = b.parent.split(/\s+/)[0];
    const vars = {
      parent: firstName, email: b.email, kids: joinNames(b.kids.map((k) => k.name)), trials: lines.join('\n'),
      studio_phone: c.studio.phone, studio_name: c.studio.name, discount: String(c.pricing.siblingDiscount),
    };
    const subject = fill(c.email.subject, vars);
    const body = fill(c.email.body, vars);
    db.prepare('INSERT INTO email_log (family_id, to_addr, subject, body) VALUES (?, ?, ?, ?)').run(familyId, b.email, subject, body);
    return { familyId, message: fill(c.trial.thankYouMessage, vars), title: fill(c.trial.thankYouTitle, vars) };
  });
  return tx();
}

/* ---------- Roster for a dated class ---------- */

export interface RosterRow {
  student_id: number; first_name: string; age: number; belt: string; status: string; student_notes: string;
  family_id: number; parent_name: string; email: string; phone: string; family_notes: string; coach_id: number | null; coach: string | null; kind: 'enrolled' | 'trial';
}

export function roster(sessionId: string, date: string): RosterRow[] {
  const enrolled = db.prepare(`SELECT s.id student_id, s.first_name, s.age, s.belt, s.status, s.notes student_notes,
      f.id family_id, f.parent_name, f.email, f.phone, f.notes family_notes, s.coach_id, u.name coach, 'enrolled' kind
    FROM enrollments e JOIN students s ON s.id = e.student_id JOIN families f ON f.id = s.family_id LEFT JOIN users u ON u.id = s.coach_id
    WHERE e.session_id = ? AND s.status = 'active' AND s.archived = 0 AND f.archived = 0`).all(sessionId) as RosterRow[];
  const trials = db.prepare(`SELECT s.id student_id, s.first_name, s.age, s.belt, s.status, s.notes student_notes,
      f.id family_id, f.parent_name, f.email, f.phone, f.notes family_notes, s.coach_id, u.name coach, 'trial' kind
    FROM trials t JOIN students s ON s.id = t.student_id JOIN families f ON f.id = s.family_id LEFT JOIN users u ON u.id = s.coach_id
    WHERE t.session_id = ? AND t.date = ? AND s.archived = 0 AND f.archived = 0`).all(sessionId, date) as RosterRow[];
  return [...enrolled, ...trials].sort((a, b) => a.first_name.localeCompare(b.first_name));
}
