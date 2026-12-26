---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Home page (src/pages/index.astro)

Scope: single long home page for Tsuyoi Ko kids' taekwondo, Antigonish NS. Mode: Persuade. Audience: parents on phones, evening; kids over the shoulder. Job: book a free trial class. Proof: the studio's own photos (assets/), authored demo schedule, prices, instructors, all labelled demo. Constraints: mobile-first, WCAG 2.2 AA, reduced motion, Astro static, front-end-only trial form.

## Direction contract

THESIS: The site is the same black stage the photos were shot on, lit only by red neon tube light; the kids in white doboks are the brightest thing on every screen. It refuses the category's generic "dark hero + brush kanji + red Book Now" template by making light itself the structure: neon lines divide, frame and point, no cards, no brush strokes.

OWN-WORLD: Stage black #060607 ground, floor black #111114 for raised regions, neon red #ff2436 tube (core #ffd6da white-hot center, glow #ff2436), dobok white #f6f6f4 for type. One accent only. Neon is drawn as a thin bright core line with soft offset-free glow ONLY on the tube itself (an actual light source, not a halo on boxes). Type: Archivo at 62% width, weight 900, for display, filling the measure; Archivo normal width for body. 強い子 vertical, lit. Photos full-bleed, never boxed.

STORY: Parent sees a fierce, happy kid mid-kick and the name with its meaning (strong kid), understands ages 4-14 in Antigonish, sees the next class tonight, scans three programs with times and prices, sees what kids gain (confidence, focus, respect), meets the coaches, and books a free trial in a short form that confirms in place.

FIRST VIEWPORT: Phone 390x844: flying-kick photo fills top ~75%, the photo already carries its own neon frame, so instead a full-width neon tube draws itself under the name on load (one stroke, ~1.2s; shown lit under reduced motion), wordmark nav top-left with menu button, 強い子 vertical right edge, "TSUYOI KO" at 62% width filling the width at ~128px over the floor reflection, one-line meaning + ages + town, and the primary "Book a free trial" button lit as a neon tube at the bottom, linking to the inline form. Desktop: photo right two-thirds, name left, same tube CTA.

FORM: Chosen card "Neon stage" (IMPECCABLE'S PICK, reroll round 2 of 2, photo-led steer). seed:f708b85b6d309153. Raises carried: one image per section that says it; hierarchy by scale contrast alone; every section has an address (#schedule, #programs, #pricing, #trial); local Antigonish time drives the "next class" line; motion is a line drawing itself, not fades.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
