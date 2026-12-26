import { bindings, defineConfig, exports } from 'cf/config';
import * as entrypoint from './src/worker.ts' with { type: 'cf-worker' };

export default defineConfig({
  worker: {
    name: 'tsuyoi-ko',
    entrypoint,
    compatibilityDate: '2026-12-01',
    env: { IMAGES: bindings.images(), ADMIN_PASSWORD: bindings.secret(), STAFF_PASSWORD: bindings.secret() },
    exports: { Studio: exports.durableObject({ storage: 'sqlite' }) },
  },
});
