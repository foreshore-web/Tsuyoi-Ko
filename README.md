# Tsuyoi Ko

Demo site for a fictional kids' taekwondo studio in Antigonish, NS, with a staff back office.

## Run it

Needs Node 22.23.4 or newer (Windows, Mac or Linux). Never copy `node_modules` between computers.

```
npm install
npm run dev          # http://localhost:4321
```

The app runs on Cloudflare Workers, and `npm run dev` uses the same runtime locally. The first start creates a local
database in `.cloudflare/state` with demo families, and prints made-up logins to the console. To choose the passwords
yourself, create `.dev.vars` before the first start:

```
ADMIN_PASSWORD=...
STAFF_PASSWORD=...
```

To start over with fresh demo data, stop the server and delete `.cloudflare/state`.

- Public site: `/`
- Staff login: `/login` (linked in the footer)
- Class schedule for staff: `/schedule`
- Back office: `/admin` (not linked anywhere on the public site)

Logins have three levels, set in Staff logins: **super admin** (the developer, edits everything), **admin** (runs the
studio, cannot change the rest of the website) and **staff** (overview and class schedule, plus whatever an admin ticks).
The rules live in `src/lib/access.ts`; `npm test` checks them.

## Deploying

Put `ADMIN_PASSWORD` and `STAFF_PASSWORD` in a file named `.secrets` (git ignores it), then:

```
npx cf auth login
npm run deploy -- --secrets-file .secrets
```

The passwords are only read when the database is first created. After that, change them in Staff logins.

## How it fits together

The whole app runs inside one Durable Object (`src/worker.ts`) that holds the SQLite database, including uploaded photos.
Starting photos are ready-made files in `public/uploads`; `assets/` holds their originals and is not used by the app.
Confirmation emails are logged in Admin → Email log; connect a mail provider in `createBooking`
(`src/lib/studio.ts`) to send them for real.
