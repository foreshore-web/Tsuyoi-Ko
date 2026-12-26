type Sess = { id: string; day: number; program: string; start: string; end: string; name: string; ages: string; label: string };
declare global {
  interface Window { __TK: { sessions: Sess[]; ages: { id: string; min: number; max: number }[]; tz: string; text: { kid: string; remove: string; hint: string } } }
}

const TK = window.__TK;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const desktop = window.matchMedia('(min-width: 960px)');

/* ---------- Menu ---------- */
const menu = document.querySelector<HTMLElement>('[data-menu]');
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
function setMenu(open: boolean) {
  if (!menu || !menuBtn) return;
  menu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('is-locked', open);
  if (open) menu.querySelector<HTMLElement>('a')?.focus();
  else menuBtn.focus({ preventScroll: true });
}
menuBtn?.addEventListener('click', () => setMenu(menu?.hidden ?? true));
document.querySelector('[data-menu-close]')?.addEventListener('click', () => setMenu(false));
menu?.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu && !menu.hidden) setMenu(false); });
menu?.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const items = Array.from(menu.querySelectorAll<HTMLElement>('a, button'));
  const first = items[0], last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* ---------- Header ---------- */
const bar = document.querySelector<HTMLElement>('[data-bar]');
const onScroll = () => bar?.classList.toggle('is-solid', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Studio time ---------- */
function nowInStudio() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: TK.tz, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday').slice(0, 3)), minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}
const toMin = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const fmt = (t: string) => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`; };
const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function findNext() {
  const now = nowInStudio();
  for (let offset = 0; offset < 8; offset++) {
    const d = (now.day + offset) % 7;
    const list = TK.sessions.filter((s) => s.day === d).sort((a, b) => a.start.localeCompare(b.start));
    for (const s of list) {
      if (offset === 0 && toMin(s.end) <= now.minutes) continue;
      return { slot: s, day: d, offset, live: offset === 0 && toMin(s.start) <= now.minutes, today: now.day };
    }
  }
  return null;
}
const next = findNext();

if (next) {
  const el = document.querySelector<HTMLElement>('[data-next]');
  const when = next.offset === 0 ? 'today' : next.offset === 1 ? 'tomorrow' : dayNames[next.day];
  if (el) {
    el.classList.add('next--live');
    el.innerHTML = next.live
      ? `<span class="next__dot" aria-hidden="true"></span><span>On the mat now: <b>${next.slot.name}</b>, until ${fmt(next.slot.end)}</span>`
      : `<span class="next__dot" aria-hidden="true"></span><span>Next class: <b>${next.slot.name}</b> (${next.slot.ages}), ${when} at ${fmt(next.slot.start)}</span>`;
  }
  const slotEl = document.querySelector(`[data-slot="${next.day}-${next.slot.start}"]`);
  if (slotEl) {
    slotEl.classList.add('is-next');
    const flag = document.createElement('span');
    flag.className = 'slot__flag';
    flag.textContent = next.live ? 'On now' : 'Next up';
    slotEl.append(flag);
  }
  const todayEl = document.querySelector<HTMLElement>(`.day[data-day="${next.today}"]`);
  todayEl?.classList.add('is-today');
  todayEl?.querySelector<HTMLElement>('[data-today-label]')?.removeAttribute('hidden');
}

/* ---------- Week: collapse days on phones, open the day of the next class ---------- */
const toggles = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-day-toggle]'));
function setDay(btn: HTMLButtonElement, open: boolean) {
  btn.setAttribute('aria-expanded', String(open));
  const body = document.getElementById(btn.getAttribute('aria-controls') ?? '');
  if (body) body.hidden = !open;
}
function applyWeekLayout() {
  const openDay = next?.day;
  for (const btn of toggles) {
    const day = Number(btn.closest<HTMLElement>('.day')?.dataset.day);
    if (desktop.matches) { setDay(btn, true); btn.tabIndex = -1; }
    else { btn.tabIndex = 0; setDay(btn, day === openDay); }
  }
}
toggles.forEach((btn) => btn.addEventListener('click', () => {
  if (desktop.matches) return;
  setDay(btn, btn.getAttribute('aria-expanded') !== 'true');
}));
applyWeekLayout();
desktop.addEventListener('change', applyWeekLayout);

/* ---------- Neon lines draw themselves ---------- */
if (!reduceMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-lit'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll<HTMLElement>('[data-draw]').forEach((l) => { l.classList.add('is-dark'); io.observe(l); });
}

/* ---------- Trial form with multiple kids ---------- */
const form = document.querySelector<HTMLFormElement>('[data-form]');
const tpl = document.querySelector<HTMLTemplateElement>('[data-kid-template]');
const kidList = document.querySelector<HTMLElement>('[data-kid-list]');
const addBtn = document.querySelector<HTMLButtonElement>('[data-kid-add]');
const siblingNote = document.querySelector<HTMLElement>('[data-sibling-note]');
const status = document.querySelector<HTMLElement>('[data-status]');
const done = document.querySelector<HTMLElement>('[data-done]');
let kidSeq = 0;
const MAX_KIDS = 6;

type Ctl = HTMLInputElement | HTMLSelectElement;
const kidEls = () => Array.from(kidList?.querySelectorAll<HTMLElement>('[data-kid]') ?? []);
const ctl = (kid: HTMLElement, k: string) => kid.querySelector<Ctl>(`[data-k="${k}"]`)!;

function fillSessions(kid: HTMLElement) {
  const prog = ctl(kid, 'program').value;
  const sel = ctl(kid, 'session') as HTMLSelectElement;
  const prev = sel.value;
  const list = TK.sessions.filter((s) => s.program === prog).sort((a, b) => ((a.day + 6) % 7) - ((b.day + 6) % 7) || a.start.localeCompare(b.start));
  sel.innerHTML = '';
  sel.append(new Option(prog ? 'Choose a day and time' : 'Pick a class first', ''));
  list.forEach((s) => sel.append(new Option(s.label, s.id)));
  sel.disabled = !prog;
  if (list.some((s) => s.id === prev)) sel.value = prev;
}

function renumber() {
  const kids = kidEls();
  kids.forEach((k, i) => {
    k.querySelector('[data-kid-label]')!.textContent = `${TK.text.kid} ${i + 1}`;
    const rm = k.querySelector<HTMLButtonElement>('[data-kid-remove]')!;
    rm.hidden = kids.length === 1;
    rm.setAttribute('aria-label', `${TK.text.remove} ${TK.text.kid.toLowerCase()} ${i + 1}`);
  });
  if (siblingNote) siblingNote.hidden = kids.length < 2;
  if (addBtn) addBtn.hidden = kids.length >= MAX_KIDS;
}

function addKid(focus = false) {
  if (!tpl || !kidList) return null;
  const n = ++kidSeq;
  const frag = tpl.content.cloneNode(true) as DocumentFragment;
  const kid = frag.querySelector<HTMLElement>('[data-kid]')!;
  kid.querySelectorAll<Ctl>('[data-k]').forEach((el) => {
    const k = el.dataset.k!;
    el.id = `kid${n}-${k}`;
    el.name = `kid${n}-${k}`;
    const err = kid.querySelector<HTMLElement>(`[data-err="${k}"]`);
    if (err) { err.id = `kid${n}-${k}-err`; el.setAttribute('aria-describedby', err.id); }
    kid.querySelector<HTMLLabelElement>(`[data-for="${k}"]`)!.htmlFor = el.id;
  });
  const hint = kid.querySelector<HTMLElement>('[data-hint]')!;
  hint.id = `kid${n}-hint`;
  ctl(kid, 'program').setAttribute('aria-describedby', `${hint.id} kid${n}-program-err`);
  let touched = false;
  ctl(kid, 'program').addEventListener('change', () => { touched = true; fillSessions(kid); });
  ctl(kid, 'age').addEventListener('change', () => {
    const age = Number(ctl(kid, 'age').value);
    const match = TK.ages.find((p) => age >= p.min && age <= p.max);
    if (match && (!touched || !ctl(kid, 'program').value)) {
      ctl(kid, 'program').value = match.id;
      fillSessions(kid);
      clearErr(ctl(kid, 'program'));
      hint.textContent = `Suggested for age ${age}. You can change it.`;
    }
  });
  kid.querySelector('[data-kid-remove]')!.addEventListener('click', () => {
    kid.remove();
    renumber();
    addBtn?.focus();
  });
  kidList.append(frag);
  renumber();
  if (focus) ctl(kid, 'name').focus();
  return kid;
}

function setErr(el: Ctl, msg?: string) {
  el.setAttribute('aria-invalid', 'true');
  const err = document.getElementById(`${el.id}-err`);
  if (err) { if (msg) err.textContent = msg; err.hidden = false; }
}
function clearErr(el: Ctl) {
  el.removeAttribute('aria-invalid');
  const err = document.getElementById(`${el.id}-err`);
  if (err) err.hidden = true;
}
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function check(el: Ctl) {
  const v = el.value.trim();
  const bad = el.required && (!v || (el.type === 'email' && !emailOk(v)));
  if (bad) setErr(el); else clearErr(el);
  return !bad;
}

if (form) {
  addKid();
  addBtn?.addEventListener('click', () => addKid(true));

  document.querySelectorAll<HTMLAnchorElement>('[data-program]').forEach((a) => a.addEventListener('click', () => {
    const kid = kidEls()[0];
    if (!kid) return;
    ctl(kid, 'program').value = a.dataset.program ?? '';
    fillSessions(kid);
    clearErr(ctl(kid, 'program'));
  }));

  form.addEventListener('focusout', (e) => {
    const el = e.target as Ctl;
    if (el.required && el.value.trim()) check(el);
  });
  form.addEventListener('input', (e) => { const el = e.target as Ctl; if (el.getAttribute('aria-invalid')) check(el); });
  form.addEventListener('change', (e) => { const el = e.target as Ctl; if (el.getAttribute('aria-invalid')) check(el); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const required = Array.from(form.querySelectorAll<Ctl>('[required]')).filter((el) => !el.disabled || el.dataset.k === 'session');
    const bad = required.filter((el) => !check(el));
    if (bad.length) {
      if (status) status.textContent = `Please fix ${bad.length} field${bad.length > 1 ? 's' : ''} above.`;
      bad[0].focus();
      return;
    }
    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const label = form.querySelector<HTMLElement>('[data-submit-label]')!;
    const original = label.textContent;
    btn.disabled = true; btn.setAttribute('aria-busy', 'true'); label.textContent = 'Booking…';
    if (status) status.textContent = '';
    const fd = new FormData(form);
    const kids = kidEls();
    const payload = {
      parent: fd.get('parent'), email: fd.get('email'), phone: fd.get('phone'), notes: fd.get('notes'), website: fd.get('website'),
      kids: kids.map((k) => ({ name: ctl(k, 'name').value, age: Number(ctl(k, 'age').value), program: ctl(k, 'program').value, session: ctl(k, 'session').value })),
    };
    try {
      const res = await fetch('/api/trial', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (!data.ok) {
        if (data.errors) {
          let first: Ctl | null = null;
          for (const [key, msg] of Object.entries<string>(data.errors)) {
            const m = key.match(/^kids\.(\d+)\.(\w+)$/);
            const el = m ? (kids[Number(m[1])] ? ctl(kids[Number(m[1])], m[2]) : null) : form.querySelector<Ctl>(`#${key}`);
            if (el) { setErr(el, msg); first ??= el; }
          }
          if (status) status.textContent = 'Please check the highlighted fields.';
          first?.focus();
        } else if (status) status.textContent = data.error ?? 'Something went wrong. Please call us.';
        return;
      }
      form.hidden = true;
      document.querySelector('[data-done-title]')!.textContent = data.title;
      document.querySelector('[data-done-text]')!.textContent = data.message;
      if (done) { done.hidden = false; done.focus(); }
    } catch {
      if (status) status.textContent = 'We couldn’t reach the studio. Check your connection and try again.';
    } finally {
      btn.disabled = false; btn.removeAttribute('aria-busy'); label.textContent = original;
    }
  });

  document.querySelector('[data-again]')?.addEventListener('click', () => {
    form.reset();
    kidList!.innerHTML = '';
    addKid();
    if (done) done.hidden = true;
    form.hidden = false;
    form.querySelector<HTMLInputElement>('#parent')?.focus();
  });
}

export {};
