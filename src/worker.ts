import { DurableObject } from 'cloudflare:workers';
import { handle } from '@astrojs/cloudflare/handler';
import { openDatabase } from './lib/db';
import { seed } from './lib/seed';

/** The whole app runs inside this one object, next to its SQLite database. A plain Worker gets only
 *  10 ms of CPU per request on the free plan, which is too little for password hashing. */
export class Studio extends DurableObject {
  constructor(ctx: DurableObjectState, env: unknown) {
    super(ctx, env);
    openDatabase(ctx.storage);
    seed();
  }
  fetch(request: Request) {
    return handle(request, this.env, this.ctx);
  }
}

export default {
  fetch(request: Request, _env: unknown, ctx: any) {
    return ctx.exports.Studio.getByName('studio').fetch(request);
  },
};
