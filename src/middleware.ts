import { defineMiddleware } from 'astro:middleware';
import { ensureSeeded } from './lib/seed';
import { currentUser } from './lib/auth';
import { canOpen } from './lib/access';

export const onRequest = defineMiddleware(async (ctx, next) => {
  await ensureSeeded();
  const user = currentUser(ctx.cookies);
  ctx.locals.user = user;
  const p = ctx.url.pathname;

  // The matched route, not the raw URL, so odd URL spellings can't dodge the check.
  const route = ctx.routePattern;
  if (route.startsWith('/admin')) {
    if (!user) return ctx.redirect(`/login?next=${encodeURIComponent(p)}`);
    const area = ctx.params.section ?? route.split('/')[2];
    if (area && !canOpen(user, area)) return new Response('Your login can’t open this page. Ask the studio admin for access.', { status: 403 });
  }
  if (route.startsWith('/schedule') && !user) return ctx.redirect(`/login?next=${encodeURIComponent(p)}`);

  const res = await next();
  if (p.startsWith('/admin') || p.startsWith('/schedule') || p.startsWith('/login')) {
    res.headers.set('Cache-Control', 'no-store');
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  return res;
});
