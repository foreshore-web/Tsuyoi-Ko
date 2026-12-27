import crypto from 'node:crypto';
import { env } from 'cloudflare:workers';
import { db } from './db';

const WIDTHS = [480, 960, 1600];

export function slug(name: string) {
  return name.toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'image';
}

/** Resize to WebP variants, store them and register the image. Returns the image id. */
export async function ingestImage(file: File) {
  const resize = async (width: number) => {
    const out = await env.IMAGES.input(file.stream()).transform({ width, fit: 'scale-down' }).output({ format: 'image/webp', quality: 78 });
    return out.response().arrayBuffer() as Promise<ArrayBuffer>;
  };
  let largest: ArrayBuffer, size: { width: number; height: number };
  try {
    largest = await resize(WIDTHS[WIDTHS.length - 1]);
    // Measured after resizing, so photos with a rotation flag get the right shape.
    size = await env.IMAGES.info(new Blob([largest]).stream());
  } catch (e) {
    console.error(e);
    throw new Error(`${file.name} could not be read as an image.`);
  }
  const files: [number, ArrayBuffer][] = [];
  for (const w of WIDTHS.filter((x) => x < size.width)) files.push([w, await resize(w)]);
  files.push([size.width, largest]);
  const id = `${slug(file.name)}-${crypto.randomBytes(3).toString('hex')}`;
  db.transaction(() => {
    for (const [w, data] of files) db.prepare('INSERT INTO image_files (name, data) VALUES (?, ?)').run(`${id}-${w}.webp`, data);
    db.prepare('INSERT INTO images (id, width, height, widths) VALUES (?, ?, ?, ?)').run(id, size.width, size.height, JSON.stringify(files.map(([w]) => w)));
  })();
  return id;
}

export interface ImgAttrs { src: string; srcset: string; width: number; height: number }

export function imgAttrs(id: string): ImgAttrs | null {
  if (!id) return null;
  const row = db.prepare('SELECT width, height, widths FROM images WHERE id = ?').get(id) as
    { width: number; height: number; widths: string } | undefined;
  if (!row) return null;
  const widths: number[] = JSON.parse(row.widths);
  const mid = widths.find((w) => w >= 960) ?? widths[widths.length - 1];
  return {
    src: `/uploads/${id}-${mid}.webp`,
    srcset: widths.map((w) => `/uploads/${id}-${w}.webp ${w}w`).join(', '),
    width: row.width,
    height: row.height,
  };
}

export function listImages() {
  return db.prepare('SELECT id, width, height, widths, created_at FROM images ORDER BY created_at DESC, id').all() as
    { id: string; width: number; height: number; widths: string; created_at: string }[];
}
