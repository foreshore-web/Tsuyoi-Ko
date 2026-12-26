---
name: Tsuyoi Ko
description: Kids' taekwondo in Antigonish, NS. A black stage lit by one red neon tube.
colors:
  stage: "#060607"
  floor: "#111114"
  rule: "#2a2a31"
  dobok-white: "#f6f6f4"
  text-secondary: "#c4c4cc"
  text-tertiary: "#9a9aa4"
  neon: "#ff2436"
  neon-core: "#ffd6da"
  neon-text: "#ff5866"
  error: "#ff8a94"
typography:
  display-hero:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(4.5rem, 28vw, 11.5rem)"
    fontWeight: 900
    lineHeight: 0.8
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 62"
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 15vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 62"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(3rem, 14vw, 4.75rem)"
    fontWeight: 900
    lineHeight: 0.85
    fontVariation: "'wdth' 62"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 900
    lineHeight: 1
    fontVariation: "'wdth' 62"
  label-button:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 850
    letterSpacing: "0.02em"
    fontVariation: "'wdth' 75"
  lede:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
  kanji:
    fontFamily: "Hiragino Kaku Gothic ProN, Hiragino Sans, Yu Gothic, Noto Sans JP, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    letterSpacing: "0.15em"
rounded:
  tube: "2px"
  field: "0.6rem"
  pill: "999px"
spacing:
  s1: "0.5rem"
  s2: "0.75rem"
  s3: "1rem"
  s4: "1.5rem"
  s5: "2rem"
  s6: "3rem"
  s7: "4.5rem"
  s8: "6.5rem"
  pad: "1.25rem"
  max: "80rem"
components:
  button-tube:
    backgroundColor: "rgb(6 6 7 / 0.55)"
    textColor: "{colors.dobok-white}"
    typography: "{typography.label-button}"
    rounded: "{rounded.pill}"
    padding: "0 1.375rem 0 1.5rem"
    height: "3.625rem"
  button-tube-hover:
    backgroundColor: "{colors.neon}"
    textColor: "{colors.stage}"
  button-tube-small:
    height: "3rem"
    rounded: "{rounded.pill}"
  link-tube:
    textColor: "{colors.dobok-white}"
    height: "2.75rem"
    padding: "0"
  link-tube-hover:
    textColor: "{colors.neon-text}"
  input:
    backgroundColor: "{colors.floor}"
    textColor: "{colors.dobok-white}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "0.75rem 0.9rem"
    height: "3.25rem"
  nav-cta:
    textColor: "{colors.dobok-white}"
    rounded: "{rounded.pill}"
    padding: "0 1.1rem"
    height: "2.75rem"
  nav-cta-hover:
    backgroundColor: "{colors.neon}"
    textColor: "{colors.stage}"
---

# Design System: Tsuyoi Ko

## Overview

**Creative North Star: "The Neon Stage"**

Every screen is the same black stage the studio's photos were shot on, lit by one red neon tube. The kids in white doboks are the brightest thing in view; type is dobok white, and the only colour is the red of the light. Light is the structure: a thin white-hot tube with a red glow divides sections, frames the primary action, marks the next class and the featured price. There are no cards, no brush strokes and no boxed photos.

Photos lead. Each section gets one image that says what the section means, and photos bleed off their own edge into the stage through feathered masks, never sitting in frames. Hierarchy comes from scale contrast alone: condensed Archivo at weight 900 fills the measure for names and headings, against plain normal-width Archivo body copy. Motion is a line drawing itself and flickering on like a real tube, never fades or slides.

Fierce in spirit, safe in substance: it should read badass to a ten-year-old over a parent's shoulder and still let the parent find the schedule, the price and the trial form in seconds on a phone.

**Key Characteristics:**
- One black ground, one red light, white type and white doboks.
- Neon tube lines as dividers, frames and pointers; glow lives only on things that are light.
- Condensed (62% width) 900-weight uppercase display set very tight against plain body.
- Full-bleed, feathered photographs; one image per section.
- Ruled rows (1px rule lines) in place of cards, for schedule and pricing.

## Colors

A near-black stage with one red neon accent and its white-hot core; everything else is greys for text hierarchy.

### Primary
- **Neon Red** (#ff2436): The tube's glow colour. Used in glow shadows, the filled hover state of tube buttons, text selection, the caret, and the underline of text links. Never used as a block fill at rest.
- **Neon Core** (#ffd6da): The white-hot centre of the tube. Used for the tube line itself, tube button and nav CTA borders, the next-class marker, list dashes, the today underline and the focus ring.
- **Neon Text** (#ff5866): The legible red for type on stage black: link hover, meta separators, coach ranks, the "today" and "next" flags, the oath's last line, the FAQ plus icon.

### Neutral
- **Stage Black** (#060607): The page ground, the header when solid (at 78 to 92% opacity), the menu sheet, and the text colour on lit (red) hover fills.
- **Floor Black** (#111114): Raised regions: form fields.
- **Rule** (#2a2a31): Every 1px divider: schedule rows, price list rows, FAQ rows, belt rows, the footer and header borders.
- **Dobok White** (#f6f6f4): Primary text, display type, emphasised values (times, prices, day names).
- **Secondary Text** (#c4c4cc): Ledes, blurbs, supporting lines.
- **Tertiary Text** (#9a9aa4): End times, hints, optional markers, demo notes, footer.
- **Error** (#ff8a94): Field error text and invalid field borders.

Belt colours (#f6f6f4, #f4c51c, #2fa65a, #2f63e0, #e2232f, #000000) are content data in the belt path only, never interface colour.

### Named Rules

**The One Light Rule.** Red is the only hue in the interface. If a second accent appears outside belt data or photographs, it is wrong.

**The Glow Is A Light Source Rule.** Glow (`--glow`, `--glow-soft`) belongs only on things drawn as neon: the tube line, tube buttons and the nav CTA, the wordmark's small neon square, the next-class dot and marker, list dashes, focused fields, and the vertical 強い子 sign. Never on cards, photos or body and display type.

## Typography

**Display Font:** Archivo Variable at 62% width (fallback Archivo, system-ui), weight 900, uppercase. Fills the measure; its narrowness lets "TSUYOI KO" span a phone at ~128px.
**Body Font:** Archivo Variable at normal width. Plain and readable; it does not compete with the display.
**Japanese:** Hiragino Kaku Gothic ProN / Yu Gothic / Noto Sans JP stack, for 強い子 only.

### Hierarchy
- **Display Hero** (900, clamp(4.5rem, 28vw, 11.5rem); 6 to 10.5rem from 960px; line-height 0.8, 62% width): The studio name in the hero only, stacked over two lines.
- **Display** (900, clamp(3.25rem, 15vw, 6rem), line-height 0.86, 62% width, balanced wrap): Every section heading. A medium variant (clamp(2.5rem, 11vw, 4rem)) for the form confirmation.
- **Headline** (900, clamp(3rem, 14vw, 4.75rem), up to 6.5rem from 960px, line-height 0.85): Program names; trait words run larger (clamp(3.5rem, 19vw, 7.5rem), up to 9rem) and overlap the bottom of their photo.
- **Title** (900, 62% width, 1.625 to 2.25rem, line-height about 1): Day names, plan names, belt names, coach names, the footer name, the mobile menu links (2.75rem).
- **Button Label** (850, 1.375rem, 75% width, uppercase, 0.02em): Tube buttons and the nav CTA; the small button drops to 1.125rem.
- **Lede** (400, 1.125rem, max 34ch, Secondary Text): The line under each section heading. The hero lede is 1.1875rem at line-height 1.4.
- **Body** (400, 1.0625rem, 1.125rem from 960px, line-height 1.55): Running copy; blurbs max 40ch, FAQ answers max 60ch.
- **Small** (0.9375rem): Times, meta, hints, notes, footer.
- **Emphasis inside text** uses weight 700 to 800 in Dobok White, never colour.

Times and prices use tabular numerals.

### Named Rules

**The Scale Alone Rule.** Hierarchy comes from size and width contrast between condensed 900 display and plain body. No eyebrows, kickers or small tracked labels above headings.

## Layout

Mobile-first single column with a side inset (`--pad`) of 1.25rem, 2rem from 640px, 3rem from 960px, and content capped at 80rem. Sections are separated by 6.5rem of top padding (9rem from 960px). Spacing steps: 0.5, 0.75, 1, 1.5, 2, 3, 4.5, 6.5rem.

Breakpoints: 640px (two-column traits with the even column dropped 6.5rem, two-column week and coaches, three-column visit) and 960px (desktop nav, split hero, two-column section heads with the lede aligned to the heading's baseline, alternating photo and copy for programs, a seven-column week, two-column price list, sticky trial photo).

The hero fills the first viewport: on phones the photo covers the top ~76svh and the name sits on its floor reflection; on desktop the photo takes the right 66% and runs behind the nav. From 960px, photos in alternating rows bleed to the viewport edge on their outer side (`--bleed`) and feather only on the edge facing the copy.

Every major section has an anchor (#programs, #schedule, #pricing, #coaches, #faq, #trial, #visit); the scroll offset is 4.5rem for the fixed header.

## Elevation & Depth

There are no drop shadows. Depth comes from light: the stage is flat black and the only "elevation" is glow from neon elements, plus tonal masks that dissolve photos into the stage.

**Shadow Vocabulary**
- **glow** (`0 0 4px #ff2436, 0 0 14px rgb(255 36 54 / 0.75), 0 0 36px rgb(255 36 54 / 0.4)`): The tube line, the next-class marker, the featured-plan tube.
- **glow-soft** (`0 0 3px #ff2436, 0 0 10px rgb(255 36 54 / 0.55)`): Small neon parts: the nav CTA, list dashes, the next-class dot, the wordmark square, focused fields.
- **tube button** (`glow` plus `inset 0 0 12px rgb(255 36 54 / 0.45)`): The tube button, a lit tube on the inside and outside.
- **sign** (text-shadow `0 0 10px rgb(255 36 54 / 0.9), 0 0 2px #ff2436`): The vertical 強い子 in the hero, the only lit type.

The header gets a 78% stage-black fill with a 12px backdrop blur once the page scrolls past 24px.

### Named Rules

**The Feather Not Frame Rule.** Photos never get borders, radii or shadows. They end by masking into the stage (gradient masks top and bottom on phones, toward the copy on desktop).

## Shapes

Shapes are straight or round, nothing in between. Tubes have 2px ends; buttons and the nav CTA are full pills (999px), like bent neon. Form fields have a 0.6rem radius. Dividers are 1px Rule lines. Photos are full-bleed rectangles that dissolve at their edges. The neon tube is 3px tall: min(9rem, 40%) wide above section heads, full width under the hero name (stopping before the photo on desktop), 6rem in the confirmation.

## Components

### Tube Button
The primary action, drawn as a lit neon tube. A 2px Neon Core border on a pill, 55% stage-black fill, Dobok White label at button weight, trailing arrow drawn as an SVG stroke. Height 3.625rem (3rem small), padding 0 1.375rem 0 1.5rem.
- **Hover:** fills Neon Red with Stage Black text; the arrow slides 4px right.
- **Active:** scales to 0.98.
- **Disabled / sending:** 0.7 opacity, progress cursor.
- **Wide:** full width, centred, for the form submit and the menu.

### Tube Link
Secondary action. Dobok White, weight 750, a 2px Neon Red underline drawn as a background line at 85%, trailing SVG arrow. Minimum 2.75rem touch height. Hover turns the text Neon Text and slides the arrow 4px.

### Neon Tube (Signature)
A 3px Neon Core line with `glow`. Above section headings it starts dark and, when scrolled into view, draws left to right (1s, ease-out) then flickers once on. Under the hero name it draws on load (1.2s). Under reduced motion it is shown already lit.

### Header
Fixed, 3.75rem tall. Wordmark: a small neon square (1rem, 2px Neon Core border, `glow-soft`) plus the name at title weight. On phones, a menu button opens a full-screen stage-black sheet of large condensed links divided by Rule lines, with a wide tube button at the bottom. From 960px, inline Secondary Text links (hover to white) and a compact pill CTA.

### Ruled Rows (Schedule, Price List, Belts, FAQ)
Lists are rows separated by 1px Rule lines, never cards. In the schedule, the next class (computed from local Antigonish time) is marked by a short vertical neon tube on its left edge plus a Neon Text flag; today's day name gets a 3px Neon Core underline on desktop. In pricing, the featured plan carries a neon tube on its top rule. Bullets in lists are short glowing dashes (0.9rem by 2px Neon Core).

### Inputs
Floor Black fill, 1px #4a4a55 border, 0.6rem radius, minimum height 3.25rem, Neon Red caret. Labels above in weight 750; optional markers in Tertiary Text. **Focus:** the border turns Neon Core with a 1px ring and `glow-soft`. **Error:** border and message in Error. Selects use a Neon Text chevron.

### FAQ Disclosure
Native details rows; the summary is weight 750, 1.125rem, minimum 3.5rem tall, with a Neon Text plus icon that rotates 45 degrees when open.

### Focus
All other focusable elements get a 3px Neon Core outline at 3px offset.

## Do's and Don'ts

### Do:
- **Do** keep the ground Stage Black (#060607) on every screen and let the white doboks in the photos be the brightest thing.
- **Do** use the neon tube (3px, Neon Core #ffd6da with `glow`) as the device that divides, frames and points.
- **Do** set names and headings in Archivo 900 at 62% width, uppercase, line-height 0.8 to 0.86, and let them fill the measure.
- **Do** give each section one photograph and feather it into the stage with a mask.
- **Do** use 1px Rule (#2a2a31) lines between rows of schedule, prices, belts and FAQs.
- **Do** animate by drawing a line and flickering it on; show it lit under reduced motion.
- **Do** keep touch targets at least 2.75rem and label demo content as demo.

### Don't:
- **Don't** add cards, panels or boxed regions with backgrounds and radii for content groups.
- **Don't** add a second accent colour; belt colours stay inside the belt path.
- **Don't** put glow on boxes, photos or text other than the 強い子 sign.
- **Don't** use brush strokes, brush-style kanji or textures.
- **Don't** frame photos with borders, radii or shadows.
- **Don't** use eyebrows, kickers or tracked uppercase labels above headings, or glyph characters (such as arrows or plus signs typed as text) as icons; draw icons as SVG strokes.
- **Don't** fade or slide content in; the only entrance motion is the tube drawing itself.
