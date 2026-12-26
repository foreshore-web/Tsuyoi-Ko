import { defaultContent, type Content } from './defaults';

export const SECTIONS: { key: keyof Content; label: string; lede: string; vars?: string }[] = [
  { key: 'studio', label: 'Studio & contact', lede: 'Name, address, phone, email and front-desk hours shown across the site.' },
  { key: 'hero', label: 'Top of page', lede: 'The first screen: photo, name, tagline and the main button.' },
  { key: 'traits', label: 'Strong looks like this', lede: 'The four big words with photos.' },
  { key: 'programs', label: 'Classes & prices', lede: 'Each class, its ages, length, price and photo. Monthly fee is what billing uses.', vars: '{program} in the link label is replaced with the class name.' },
  { key: 'schedule', label: 'Weekly schedule', lede: 'When each class runs. Staff see these on the class schedule; parents pick from them in the trial form.' },
  { key: 'pricing', label: 'Pricing', lede: 'Plans, notes and the sibling discount used for family billing.' },
  { key: 'belts', label: 'Belt path', lede: 'The belt ranks and when kids usually reach them.' },
  { key: 'coaches', label: 'Coaches & oath', lede: 'Coach photos and bios, and the oath said at the end of every class.' },
  { key: 'faq', label: 'FAQs', lede: 'Questions parents ask. Drag order with the arrows.' },
  { key: 'trial', label: 'Trial form & thank you', lede: 'Form labels, the “add another kid” link and the thank-you message.', vars: 'Thank-you message can use {parent}, {kids}, {email}. Sibling note can use {discount}.' },
  { key: 'email', label: 'Confirmation email', lede: 'Sent to parents after they book a trial. For now emails are logged, not sent (see Email log).', vars: 'Use {parent}, {kids}, {email}, {trials} (one line per kid with class, day and time), {studio_phone}, {studio_name}.' },
  { key: 'bands', label: 'Photo bands', lede: 'The two full-width photos between sections.' },
  { key: 'visit', label: 'Find the dojang', lede: 'Heading for the address block. Address and hours live in Studio & contact.' },
  { key: 'footer', label: 'Footer', lede: 'Legal notes, credit, copyright and the staff login link.', vars: 'Copyright can use {year}.' },
  { key: 'seo', label: 'Search & sharing', lede: 'Page title and description shown in search results and link previews.' },
];

const LABELS: Record<string, string> = {
  q: 'Question', a: 'Answer', ledeStrong: 'Lede (bold part)', nameLine1: 'Name, line 1', nameLine2: 'Name, line 2',
  cta: 'Button label', nextFallback: 'Fallback under the button', minAge: 'Youngest age', maxAge: 'Oldest age',
  monthlyFee: 'Monthly fee (CAD, for billing)', learns: 'What they learn', alt: 'Image description (for screen readers)',
  hex: 'Colour', when: 'When', per: 'Per', lines: 'Lines', featured: 'Highlight this plan', siblingDiscount: 'Sibling discount (%)',
  demoNote: 'Demo note', oathIntro: 'Oath intro line', oath: 'Oath lines', deskHours: 'Front-desk hours', restDay: 'Rest-day line',
  pricingImage: 'Photo above pricing', pricingAlt: 'Its description', beltsImage: 'Photo in belt section', beltsAlt: 'Its description',
  body: 'Email body', fromName: 'From name', thankYouTitle: 'Thank-you title', thankYouMessage: 'Thank-you message',
  againLabel: '“Book another” label', addKid: '“Add another kid” link', removeKid: '“Remove kid” label', siblingNote: 'Sibling note',
  kidsHeading: 'Kids heading', labelParent: 'Label: parent name', labelEmail: 'Label: email', labelPhone: 'Label: phone',
  labelChild: 'Label: kid’s name', labelAge: 'Label: age', labelProgram: 'Label: class', labelSession: 'Label: day & time',
  labelNotes: 'Label: notes', notesPlaceholder: 'Notes placeholder', programHint: 'Class hint', linkLabel: 'Link label',
  staffLogin: 'Staff login link', items: 'Items', sessions: 'Class times', plans: 'Plans', notes: 'Notes', kanji: 'Kanji',
  program: 'Class', day: 'Day', start: 'Starts', end: 'Ends', id: 'ID', ages: 'Ages (shown)', length: 'Length',
  image: 'Photo', word: 'Word', line: 'Line', rank: 'Rank & role', blurb: 'Description', price: 'Price (shown)',
  street: 'Street', town: 'Town', postal: 'Postal code', parking: 'Parking note', days: 'Days', hours: 'Hours',
  privacy: 'Privacy', accessibility: 'Accessibility', demo: 'Demo notice', credit: 'Credit', creditName: 'Linked part of the credit', creditUrl: 'Credit link (web address)', copyright: 'Copyright',
};

const HINTS: Record<string, string> = {
  'programs.items.id': 'Short code used to link students and class times. Leave blank on a new class to generate one. Changing it unlinks existing students.',
  'schedule.sessions.id': 'Leave blank to generate. Changing it unlinks enrolments.',
  'pricing.siblingDiscount': 'Applied to every kid after the first in a family.',
  'footer.creditName': 'Must match words in the credit. Those words become the link.',
  'footer.creditUrl': 'For example https://example.com. Leave blank for no link.',
  'hero.nextFallback': 'Shown when scripts are off. Normally replaced by the live “next class” line.',
};

/** Top-level fields folded into one card. Fields not listed stay where they are. */
export const GROUPS: Partial<Record<string, [string, string[]][]>> = {
  programs: [['Heading and intro', ['heading', 'lede', 'linkLabel']]],
  schedule: [['Heading and intro', ['heading', 'lede', 'restDay']]],
  pricing: [['Heading and intro', ['heading', 'lede', 'demoNote']], ['Notes under the plans', ['notes']]],
  belts: [['Heading and intro', ['heading', 'lede']]],
  coaches: [['Heading and intro', ['heading', 'lede', 'demoNote']], ['Oath', ['oathIntro', 'oath']]],
  trial: [
    ['Heading and photo', ['heading', 'lede', 'image', 'alt']],
    ['Parent fields', ['labelParent', 'labelEmail', 'labelPhone', 'labelNotes', 'notesPlaceholder']],
    ['Kid fields', ['kidsHeading', 'labelChild', 'labelAge', 'labelProgram', 'labelSession', 'programHint', 'addKid', 'removeKid', 'siblingNote']],
    ['Send button and privacy note', ['submit', 'privacy']],
    ['Thank-you message', ['thankYouTitle', 'thankYouMessage', 'againLabel']],
  ],
};

const PATH_LABELS: Record<string, string> = {
  'programs.items': 'Classes', 'traits.items': 'Words', 'faq.items': 'Questions', 'coaches.items': 'Coaches',
  'belts.items': 'Belts', 'pricing.plans': 'Plans', 'pricing.notes': 'Notes under the plans', 'schedule.sessions': 'Class times',
};

export function labelFor(key: string, path = '') {
  return PATH_LABELS[path] ?? LABELS[key] ??key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase());
}
export function hintFor(path: string) { return HINTS[path.replace(/\.\d+(?=\.|$)/g, '')]; }

export const isImageKey = (k: string) => k === 'image' || /Image$/.test(k);
export const isLongText = (k: string, v: string) =>
  /\n/.test(v) || v.length > 90 || ['body', 'blurb', 'a', 'line', 'lede', 'privacy', 'accessibility', 'demo', 'thankYouMessage', 'description'].includes(k);

/** Force a value into the shape of the default (drops unknown keys, coerces types). */
export function conform(value: unknown, proto: unknown): unknown {
  if (typeof proto === 'string') return typeof value === 'string' ? value.slice(0, 20_000) : value == null ? '' : String(value);
  if (typeof proto === 'number') { const n = Number(value); return Number.isFinite(n) ? n : proto; }
  if (typeof proto === 'boolean') return value === true || value === 'true' || value === 'on';
  if (Array.isArray(proto)) {
    if (!Array.isArray(value)) return proto;
    const p = proto[0] ?? '';
    return value.slice(0, 200).map((v) => conform(v, p));
  }
  if (proto && typeof proto === 'object') {
    const src = (value && typeof value === 'object' ? value : {}) as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const [k, p] of Object.entries(proto)) out[k] = k in src ? conform(src[k], p) : p;
    return out;
  }
  return value;
}

const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30);
const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

/** Section-specific cleanup after conform. */
export function finalize(key: keyof Content, v: any) {
  if (key === 'programs') {
    const seen = new Set<string>();
    for (const p of v.items) {
      let id = slugify(p.id || p.name) || 'class';
      while (seen.has(id)) id += '-2';
      seen.add(id);
      p.id = id;
      if (p.maxAge < p.minAge) [p.minAge, p.maxAge] = [p.maxAge, p.minAge];
    }
  }
  if (key === 'schedule') {
    const seen = new Set<string>();
    v.sessions = v.sessions.filter((s: any) => s.program && /^\d{2}:\d{2}$/.test(s.start));
    for (const s of v.sessions) {
      s.day = Math.min(6, Math.max(0, Math.round(s.day)));
      if (!/^\d{2}:\d{2}$/.test(s.end) || s.end <= s.start) s.end = s.start;
      let id = slugify(s.id) || `${DAYS[s.day]}-${s.program}-${s.start.replace(':', '')}`;
      while (seen.has(id)) id += '-2';
      seen.add(id);
      s.id = id;
    }
  }
  if (key === 'footer' && v.creditUrl && !/^https?:\/\//i.test(v.creditUrl)) v.creditUrl = `https://${v.creditUrl}`;
  if (key === 'pricing') v.siblingDiscount = Math.min(100, Math.max(0, v.siblingDiscount));
  return v;
}

export function protoFor(key: keyof Content) { return defaultContent[key]; }
