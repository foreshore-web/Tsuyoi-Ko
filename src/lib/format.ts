// Shared by the server and the browser editor script, so no server imports here.
export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const fmtTime = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
};

/** One-line summary shown on a collapsed card in the content editor. */
export function itemTitle(v: any, programName: (id: string) => string | undefined): string {
  const parts = v.start !== undefined
    ? [DAY_NAMES[v.day], [v.start, v.end].filter(Boolean).map(fmtTime).join('–'), programName(v.program)]
    : [v.name ?? v.word ?? v.q ?? v.days, v.price ? `${v.price} ${v.per ?? ''}`.trim() : v.rank ?? v.when ?? v.hours];
  return parts.filter(Boolean).join(' · ') || 'New';
}
