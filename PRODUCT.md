# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output). Mobile-first.

## Users

Parents and guardians in Antigonish, Nova Scotia (and surrounding Antigonish County) looking for an after-school activity that builds confidence, focus and fitness in kids aged 4–14. They usually browse on a phone, often between pickups or in the evening, and decide whether to try a class.

Secondary: the kids themselves, who look over a parent's shoulder and need to think "I want to do that."

## Product Purpose

Tsuyoi Ko is a (fictional, demo) kids' taekwondo studio. The site exists to get a parent to book a free trial class. Success = trial booking submitted.

## Positioning

The name: 強い子 (tsuyoi ko), Japanese for "strong kid." The studio's claim is that strength means character as much as kicks: confidence, respect, discipline, standing up for others. Small-town studio, kids only.

## Capabilities and Constraints

- Primary action: book a free trial class (parent name, contact, child age, preferred class).
- Programs, three age tiers: Little Tigers (4–6), Juniors (7–10), Youth (11–14), plus a family / sparring option.
- Demo project: class names, times, prices, instructors and address are invented and must read as plausible, not as real claims about a real business.
- No backend: the trial form is front-end only for the demo.

## Brand Commitments

- Name: Tsuyoi Ko. Meaning "strong kid" must be communicated.
- Location: Antigonish, Nova Scotia.
- User asked for the site to feel "badass" while being for kids.

## Evidence on Hand

Photos in `assets/` (kids in doboks: close-ups, punches, flying kick, group practice). No real testimonials, reviews or stats exist; any shown are labelled demo content.

## Product Principles

1. Lead with the kid's transformation, not the martial art's mechanics.
2. Every screen moves a parent one step closer to a free trial.
3. Schedule and price must be answerable in seconds on a phone.
4. Fierce in spirit, safe and welcoming in substance.

## Accessibility & Inclusion

WCAG 2.2 AA. Respect reduced motion. Readable for parents on small screens outdoors.

## Phase 2: studio back office (supersedes "no backend")

- **Stack:** Astro server output on Cloudflare Workers (`@astrojs/cloudflare`). The app runs inside one Durable Object whose SQLite database holds all content, records and uploaded photos. Uploads are resized to WebP with Cloudflare Images. Starting photos ship in `public/uploads/`.
- **Public site** reads all content from the database. The trial form books one or more kids per family. Each kid becomes a student tied to one family record, so the sibling discount applies on billing.
- **/admin** (never linked publicly): super admins edit every content section and the image library. Admins manage families and students, payments, staff logins, classes, schedule, prices, belts, coaches, the trial form and the confirmation email. Staff see the overview plus the sections an admin grants them. Emails are logged and previewed, not sent.
- **/schedule** (any staff login, via the footer's "Staff login" link): staff start on the kids assigned to them and can switch to all kids. Shows per-class head counts by date, student and parent details, notes. Payment status is shown only to admins and staff with "Can see payments".
- **Billing:** staff record payments by hand. Status is Paid, Due (until the 7th) or Overdue, against the family's monthly fee after the sibling discount.