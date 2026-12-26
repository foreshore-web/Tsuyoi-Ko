import type { User } from './auth';

/** Website sections a studio admin may edit. Everything else on the site is super admin only. */
export const ADMIN_CONTENT = ['programs', 'schedule', 'pricing', 'belts', 'coaches', 'trial', 'email'];
/** Areas an admin can open up to a staff login. Staff logins are left out: they could make themselves admin. */
export const GRANTABLE = ['families', 'emails', ...ADMIN_CONTENT];

/** `area` is the page name after /admin/, or the section key for /admin/content/. Unknown areas are super admin only. */
export function canOpen(u: Pick<User, 'role' | 'is_super' | 'sections'>, area: string) {
  if (u.role === 'admin') return u.is_super === 1 || area === 'staff' || GRANTABLE.includes(area);
  return GRANTABLE.includes(area) && u.sections.split(',').includes(area);
}
