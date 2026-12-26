import test from 'node:test';
import assert from 'node:assert/strict';
import { canOpen } from './access.ts';

const superAdmin = { role: 'admin', is_super: 1, sections: '' } as const;
const admin = { role: 'admin', is_super: 0, sections: '' } as const;
const staff = { role: 'staff', is_super: 0, sections: 'families,staff,seo' } as const;

test('super admin opens everything', () => { for (const a of ['seo', 'images', 'staff', 'pricing']) assert.ok(canOpen(superAdmin, a)); });
test('admin runs the studio but cannot change the website', () => {
  for (const a of ['staff', 'families', 'emails', 'email', 'schedule', 'pricing', 'belts', 'coaches', 'trial']) assert.ok(canOpen(admin, a), a);
  for (const a of ['seo', 'footer', 'hero', 'images', 'studio', '']) assert.ok(!canOpen(admin, a), a);
});
test('staff open only granted areas, never staff logins or super admin sections', () => {
  assert.ok(canOpen(staff, 'families'));
  for (const a of ['staff', 'seo', 'emails', 'pricing', '']) assert.ok(!canOpen(staff, a), a);
});
