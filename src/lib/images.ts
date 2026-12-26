import sharp from 'sharp';
import path from 'node:path';
import crypto from 'node:crypto';
import { db, UPLOAD_DIR } from './db';

const WIDTHS = [480, 960, 1600];

export function slug(name: string) {
  return name.toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'image';
}

/** Resize to WebP variants and register in the images table. Returns the image id. */
export async function ingestImage(buf: Buffer, name: string, fixedId?: string) {
  const meta = await sharp(buf).rotate().metadata();
  if (!meta.width || !meta.height) throw new Error('Not an image');
  const id = fixedId ?? `${slug(name)}-${crypto.randomBytes(3).toString('hex')}`;
  const widths = WIDTHS.filter((w) => w < meta.width!).concat(meta.width! < 1600 ? [meta.width!] : []);
  const unique = [...new Set(widths.length ? widths : [meta.width!])].sort((a, b) => a - b);
  for (const w of unique) {
    await sharp(buf).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 })
      .toFile(path.join(UPLOAD_DIR, `${id}-${w}.webp`));
  }
  const ratioH = Math.round((meta.height / meta.width) * unique[unique.length - 1]);
  db.prepare('INSERT OR REPLACE INTO images (id, width, height, widths) VALUES (?, ?, ?, ?)')
    .run(id, unique[unique.length - 1], ratioH, JSON.stringify(unique));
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
