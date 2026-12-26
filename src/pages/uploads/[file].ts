import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import { UPLOAD_DIR } from '../../lib/db';

export const GET: APIRoute = ({ params }) => {
  const name = String(params.file ?? '');
  if (!/^[a-z0-9-]+-\d+\.webp$/.test(name)) return new Response('Not found', { status: 404 });
  const file = path.join(UPLOAD_DIR, name);
  if (!fs.existsSync(file)) return new Response('Not found', { status: 404 });
  return new Response(fs.readFileSync(file), {
    headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
};
