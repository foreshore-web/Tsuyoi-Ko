import type { APIRoute } from 'astro';
import { getContent } from '../../lib/db';
import { validateBooking, createBooking } from '../../lib/studio';

const recent = new Map<string, number[]>();

export const POST: APIRoute = async ({ request, clientAddress }) => {
  // Light rate limit: 5 bookings per 10 minutes per address.
  const key = clientAddress ?? 'unknown';
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < 600_000);
  if (hits.length >= 5) return Response.json({ ok: false, error: 'Too many requests. Please call us instead.' }, { status: 429 });

  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ ok: false, error: 'Bad request.' }, { status: 400 }); }
  if ((body as Record<string, unknown>)?.website) return Response.json({ ok: true, title: '', message: '' }); // honeypot

  const c = getContent();
  const v = validateBooking(body, c);
  if (!v.ok) return Response.json({ ok: false, errors: v.errors }, { status: 422 });

  hits.push(now);
  recent.set(key, hits);
  const r = createBooking(v.value, c);
  return Response.json({ ok: true, title: r.title, message: r.message });
};
