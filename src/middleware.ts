import { defineMiddleware } from 'astro:middleware';
import { ensureSeeded } from './lib/seed';
import { currentUser } from './lib/auth';

export const onRequest = defineMiddleware(async (ctx, next) => {
  await ensureSeeded();
  const user = currentUser(ctx.cookies);
  ctx.locals.user = user;
  const p = ctx.url.pathname;

  if (p.startsWith('/admin')) {
    if (!user) return ctx.redirect(`/login?next=${encodeURIComponent(p)}`);
    if (user.role !== 'admin') return new Response('Admins only.', { status: 403 });
  }
  if (p.startsWith('/schedule') && !user) return ctx.redirect(`/login?next=${encodeURIComponent(p)}`);

  const res = await next();
  if (p.startsWith('/admin') || p.startsWith('/schedule') || p.startsWith('/login')) {
    res.headers.set('Cache-Control', 'no-store');
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  return res;
});
