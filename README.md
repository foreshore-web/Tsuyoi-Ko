# Tsuyoi Ko

Demo site for a fictional kids' taekwondo studio in Antigonish, NS, with a staff back office.

## Run it

Needs Node 22.23.4 or newer (Windows, Mac or Linux). Never copy `node_modules` between computers.

```
npm install
npm run build
npm start            # http://localhost:4321  (set PORT / HOST to change)
```

`npm run dev` also works for editing code.

On first run the server creates `data/` with the database, imports the photos in `assets/`, adds demo
families, and writes generated logins to `data/FIRST_RUN_LOGINS.txt` (also printed to the console).
`data/` is not in git, so each computer starts with its own demo data. To move real data, stop the server and copy the whole `data/` folder.
Set `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `STAFF_PASSWORD` before the first run to choose them yourself.

- Public site: `/`
- Staff login: `/login` (linked in the footer)
- Class schedule for staff: `/schedule`
- Back office: `/admin` (not linked anywhere on the public site)

Logins have three levels, set in Staff logins: **super admin** (the developer, edits everything), **admin** (runs the
studio, cannot change the rest of the website) and **staff** (overview and class schedule, plus whatever an admin ticks).
The rules live in `src/lib/access.ts`; `npm test` checks them.

## Deploying

Build with your domain allowed, for example `ALLOWED_HOSTS=tsuyoiko.ca,www.tsuyoiko.ca npm run build`,
and keep `data/` on persistent disk. Back up `data/tsuyoi.db` and `data/uploads/`.
Confirmation emails are logged in Admin → Email log; connect a mail provider in `createBooking`
(`src/lib/studio.ts`) to send them for real.