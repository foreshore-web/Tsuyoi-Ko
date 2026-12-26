import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// Hosts the server answers for. Needed so Astro can build correct URLs and
// block cross-site form posts. Add your real domain via ALLOWED_HOSTS at build time,
// e.g. ALLOWED_HOSTS=tsuyoiko.ca,www.tsuyoiko.ca
const extra = (process.env.ALLOWED_HOSTS ?? '').split(',').map((h) => h.trim()).filter(Boolean);

export default defineConfig({
  site: 'https://tsuyoiko.example',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  security: {
    checkOrigin: true,
    allowedDomains: ['localhost', '127.0.0.1', ...extra].map((hostname) => ({ hostname })),
  },
  vite: { ssr: { external: ['better-sqlite3', 'sharp'] } },
});
