import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { db, DATA_DIR, UPLOAD_DIR } from './db';
import { ingestImage, slug } from './images';
import { hashPassword } from './auth';
import { defaultContent } from './defaults';
import { studioNow, addDays, nextOccurrence, familyFee } from './studio';

const ASSET_DIR = path.resolve(process.env.ASSET_DIR ?? 'assets');

/** Map of asset file names whose slug differs from the id used in content. */
const RENAME: Record<string, string> = { 'group-landsacpe-photo': 'group-landscape' };

let ready: Promise<void> | null = null;
export function ensureSeeded() {
  ready ??= seed();
  return ready;
}

async function seed() {
  // 1. Images: ingest every asset not yet registered.
  if (fs.existsSync(ASSET_DIR)) {
    // An image counts as present only if its files are still on disk.
    const have = new Set((db.prepare('SELECT id, widths FROM images').all() as { id: string; widths: string }[])
      .filter((r) => (JSON.parse(r.widths) as number[]).every((w) => fs.existsSync(path.join(UPLOAD_DIR, `${r.id}-${w}.webp`))))
      .map((r) => r.id));
    for (const f of fs.readdirSync(ASSET_DIR)) {
      if (!/\.(jpe?g|png|webp)$/i.test(f)) continue;
      const base = slug(f);
      const id = RENAME[base] ?? base;
      if (have.has(id)) continue;
      await ingestImage(fs.readFileSync(path.join(ASSET_DIR, f)), f, id);
    }
  }

  // 2. Users.
  const userCount = (db.prepare('SELECT COUNT(*) n FROM users').get() as { n: number }).n;
  if (userCount === 0) {
    const adminEmail = (process.env.ADMIN_EMAIL ?? 'admin@tsuyoiko.example').toLowerCase();
    const adminPw = process.env.ADMIN_PASSWORD ?? crypto.randomBytes(6).toString('base64url');
    const staffPw = process.env.STAFF_PASSWORD ?? crypto.randomBytes(6).toString('base64url');
    const ins = db.prepare('INSERT INTO users (email, name, password_hash, role, can_see_payments, is_super) VALUES (?, ?, ?, ?, ?, ?)');
    ins.run(adminEmail, 'Studio Admin', hashPassword(adminPw), 'admin', 1, 1);
    ins.run('liam@tsuyoiko.example', 'Coach Liam MacIsaac', hashPassword(staffPw), 'staff', 0, 0);
    ins.run('priya@tsuyoiko.example', 'Coach Priya Raman', hashPassword(staffPw), 'staff', 1, 0);
    const note = [
      'Tsuyoi Ko first-run logins (change these in /admin → Staff).',
      `Super admin: ${adminEmail} / ${adminPw}`,
      `Staff (no payment access): liam@tsuyoiko.example / ${staffPw}`,
      `Staff (can see payments): priya@tsuyoiko.example / ${staffPw}`,
      '',
    ].join('\n');
    fs.writeFileSync(path.join(DATA_DIR, 'FIRST_RUN_LOGINS.txt'), note);
    console.log(`\n${note}`);
  }

  // 3. Demo families, students, enrollments and payments.
  const famCount = (db.prepare('SELECT COUNT(*) n FROM families').get() as { n: number }).n;
  if (famCount === 0) seedDemoStudents();
}

function seedDemoStudents() {
  const now = studioNow();
  const period = now.date.slice(0, 7);
  const sessions = defaultContent.schedule.sessions;
  const byProgram = (p: string) => sessions.filter((s) => s.program === p).map((s) => s.id);
  const fams: { parent: string; email: string; phone: string; notes: string; pay: 'paid' | 'none' | 'partial';
    kids: { name: string; age: number; program: string; belt: string; notes?: string; status?: 'active' | 'trial' }[] }[] = [
    { parent: 'Sarah MacDonald', email: 'sarah.macdonald@example.com', phone: '(902) 555-0101', notes: 'Prefers text over calls.', pay: 'paid',
      kids: [{ name: 'Ella', age: 5, program: 'tigers', belt: 'Yellow' }, { name: 'Finn', age: 8, program: 'juniors', belt: 'Green' }] },
    { parent: 'Omar Haddad', email: 'omar.haddad@example.com', phone: '(902) 555-0102', notes: '', pay: 'paid',
      kids: [{ name: 'Layla', age: 11, program: 'youth', belt: 'Blue', notes: 'Competition team prospect.' }] },
    { parent: 'Jen Chisholm', email: 'jen.chisholm@example.com', phone: '(902) 555-0103', notes: 'Dad does Saturday pickup.', pay: 'none',
      kids: [{ name: 'Noah', age: 7, program: 'juniors', belt: 'White', notes: 'Peanut allergy, EpiPen in bag.' }, { name: 'Ava', age: 4, program: 'tigers', belt: 'White' }] },
    { parent: 'Mei Tanaka', email: 'mei.tanaka@example.com', phone: '(902) 555-0104', notes: '', pay: 'paid',
      kids: [{ name: 'Kenji', age: 13, program: 'youth', belt: 'Red' }] },
    { parent: 'Rachel Fraser', email: 'rachel.fraser@example.com', phone: '(902) 555-0105', notes: 'Asked about Family Sparring.', pay: 'partial',
      kids: [{ name: 'Isla', age: 9, program: 'juniors', belt: 'Yellow' }, { name: 'Callum', age: 12, program: 'youth', belt: 'Green' }, { name: 'Rory', age: 6, program: 'tigers', belt: 'White', notes: 'Shy at first, warms up fast.' }] },
    { parent: 'Daniel Okafor', email: 'daniel.okafor@example.com', phone: '(902) 555-0106', notes: '', pay: 'none',
      kids: [{ name: 'Tobi', age: 10, program: 'juniors', belt: 'Blue' }] },
    { parent: 'Amy Gillis', email: 'amy.gillis@example.com', phone: '(902) 555-0107', notes: 'Booked from Instagram.', pay: 'none',
      kids: [{ name: 'Lucy', age: 6, program: 'tigers', belt: 'White', status: 'trial', notes: 'First class ever. A bit nervous.' }] },
    { parent: 'Marc Boudreau', email: 'marc.boudreau@example.com', phone: '(902) 555-0108', notes: '', pay: 'paid',
      kids: [{ name: 'Léa', age: 8, program: 'juniors', belt: 'Green' }, { name: 'Max', age: 8, program: 'family', belt: 'Green', notes: 'Comes with dad on Fridays.' }] },
  ];
  const tx = db.transaction(() => {
    for (const f of fams) {
      const fid = Number(db.prepare('INSERT INTO families (parent_name, email, phone, notes, source, demo) VALUES (?, ?, ?, ?, ?, 1)')
        .run(f.parent, f.email, f.phone, f.notes, 'demo').lastInsertRowid);
      let fee = 0;
      f.kids.forEach((k, i) => {
        const status = k.status ?? 'active';
        const sid = Number(db.prepare('INSERT INTO students (family_id, first_name, age, program_id, status, belt, notes) VALUES (?, ?, ?, ?, ?, ?, ?)')
          .run(fid, k.name, k.age, k.program, status, k.belt, k.notes ?? '').lastInsertRowid);
        if (status === 'active') {
          const ids = byProgram(k.program);
          for (const sess of k.program === 'family' ? ids : ids.slice(0, 2).concat(i % 2 ? ids.slice(-1) : [])) {
            db.prepare('INSERT OR IGNORE INTO enrollments (student_id, session_id) VALUES (?, ?)').run(sid, sess);
          }
          const prog = defaultContent.programs.items.find((p) => p.id === k.program)!;
          fee += i === 0 ? prog.monthlyFee : prog.monthlyFee * (1 - defaultContent.pricing.siblingDiscount / 100);
        } else {
          const sess = sessions.find((s) => s.program === k.program)!;
          db.prepare('INSERT INTO trials (student_id, session_id, date) VALUES (?, ?, ?)').run(sid, sess.id, nextOccurrence(sess, now));
        }
      });
      void fee;
      const cents = familyFee(fid);
      const ins = db.prepare('INSERT INTO payments (family_id, amount_cents, period, paid_on, method, note) VALUES (?, ?, ?, ?, ?, ?)');
      const prev = addDays(`${period}-01`, -1).slice(0, 7);
      if (cents) ins.run(fid, cents, prev, `${prev}-02`, 'e-transfer', 'Demo payment');
      if (f.pay === 'paid' && cents) ins.run(fid, cents, period, `${period}-02`, 'e-transfer', 'Demo payment');
      if (f.pay === 'partial' && cents) ins.run(fid, Math.round(cents / 2), period, `${period}-03`, 'cash', 'Demo: half paid');
    }
    db.exec(`UPDATE students SET coach_id = (SELECT id FROM users WHERE email =
      CASE program_id WHEN 'tigers' THEN 'priya@tsuyoiko.example' ELSE 'liam@tsuyoiko.example' END)`);
  });
  tx();
}
