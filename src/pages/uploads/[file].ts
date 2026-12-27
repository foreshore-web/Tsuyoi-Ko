import type { APIRoute } from 'astro';
import { db } from '../../lib/db';

// Photos uploaded in the back office. The starting photos are static files in public/uploads.
export const GET: APIRoute = ({ params }) => {
  const data = db.prepare('SELECT data FROM image_files WHERE name = ?').pluck().get(params.file) as ArrayBuffer | undefined;
  if (!data) return new Response('Not found', { status: 404 });
  return new Response(data, {
    headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
};
