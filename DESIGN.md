---
name: Velík a Polly
description: A cartoon road-trip map, inked and cel-shaded, that two kittens narrate from a night forest in Croatia to a living room in Prague.
colors:
  land: '#cfdc9c'
  land-light: '#dde7b4'
  sea: '#3a78b0'
  forest: '#3f6b34'
  sun: '#f2b632'
  route: '#d6332a'
  route-shade: '#a8241c'
  stamp: '#c42d23'
  ink: '#161311'
  ink-soft: '#27301a'
  paper: '#fbfaf5'
  paper-shade: '#ebe3cc'
  night: '#10233a'
  tape: '#f6d37a'
  tape-shade: '#e0b04a'
  quote: '#e4f1e7'
  quote-shade: '#c5e0cb'
  ground-shadow: 'rgba(40, 60, 15, 0.55)'
typography:
  marker:
    fontFamily: "'Nunito Variable', system-ui, sans-serif"
    use: 'everything: display, narration, buttons'
    headings: '800, INFM 100, BNCE 40, letter-spacing -0.02em, line-height 1.02'
  label:
    fontFamily: "'Archivo Variable', 'Arial Narrow', sans-serif"
    use: 'printed captions only (Text variant label)'
    style: '700, wdth 70, 11px, uppercase, letter-spacing 0.08em'
  body:
    fontSize: '17px (1.0625rem)'
    lineHeight: '1.55'
  variants: 'display, title, heading, subheading, lede, body, small, label'
rounded:
  photo-inner: '6px'
  sheet: '10px'
  button: '14px'
  card: '18px'
  bubble: '28px 28px 32px 26px / 26px 30px 28px 30px'
  chip: '999px'
  round-button: '50%'
spacing:
  pad: 'clamp(16px, 4.5vw, 48px)'
  section: 'clamp(72px, 10vw, 128px) vertical'
  wrap: '1120px max width'
  card-pad: '18px 20px'
stroke:
  outline: '3px solid ink'
motion:
  ease-out: 'cubic-bezier(0.16, 1, 0.3, 1)'
  ease-back: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
  bouncy-hover: 'spring stiffness 520, damping 18; scale 1.04, rotate -1.5deg, y -2px'
  bouncy-press: 'spring stiffness 700, damping 22; scale 0.95'
  pendulum: 'spring stiffness 160, damping 4.5, mass 0.9'
breakpoints:
  wide: '760px (WIDE in src/lib/motion/viewport.js)'
  desktop: '1024px'
components:
  button-red:
    backgroundColor: '{colors.route}'
    textColor: '{colors.paper}'
    shade: '{colors.route-shade}'
  button-paper:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    shade: '{colors.paper-shade}'
    hover: '{colors.land-light}'
  button:
    minHeight: '60px'
    fontSize: '1.35rem, 800'
    rounded: '{rounded.button}'
  card:
    backgroundColor: '{colors.paper}'
    rounded: '{rounded.card}'
    shadow: 'inset -6px -7px paper-shade, inset 4px 4px #fff, 0 16px 18px -12px ground-shadow'
  photo:
    backgroundColor: '{colors.paper}'
    rounded: '{rounded.sheet}'
    padding: '9px 9px 14px'
  chip:
    backgroundColor: '{colors.paper}'
    rounded: '{rounded.chip}'
    fontSize: '0.95rem, 700'
---

# Design System: Velík a Polly

> **Source of truth** for how the site looks and moves. If a request contradicts a rule or a Do/Don't here, or adds a colour, type size, surface or motion this file doesn't have, stop and ask before writing the conflicting code. When a change ships a new visual pattern, update this file in the same change.

## Overview

**Creative North Star: "A cartoon adventure map the cats drive across"**

- The page is one scroll from night to night: it opens in a dark forest under Velebit with the two kittens looking at one warm window, rolls down into a pale-green cartoon map that a car drives along as you scroll, and closes in a living room lit by its fire.
- Everything is drawn like a cel-shaded cartoon: a 3px ink outline, a flat fill, and a flat darker shade along the lower-right edge. No gradients on objects, no soft UI.
- Paper is the material of anything you read: story cards, photos, the vet report, the postcard, the flyer. Paper is taped or clipped onto the scene, never floating.
- The accent is the route red. It marks the route itself, the reached pins, the primary button and the stamps.
- It refuses the pastel shelter page: no photo hero, no paw icons, no row of equal cards.

**Key Characteristics:**

- Rounded Nunito at heavy weights for everything; condensed Archivo capitals only for small printed captions.
- Things wobble: buttons spring on hover, photos swing on their pegs, the cats' heads bobble. All of it stops under reduced motion.
- Mobile-first: drawn for a phone held in one hand, with a write-to-us button under the thumb.

## Colors

The page palette is the `:root` custom properties in `src/app.css`. Drawings (trees, dogs, furniture, the hero's sky) keep their own literal shades inside their component, because each is a fixed illustration, not a theme.

### Map

- **Land** `#cfdc9c`: the page background, with the SVG paper grain (`--grain`) over it. **Land light** `#dde7b4` is the hover of paper buttons and the lighter fields.
- **Forest** `#3f6b34`, **Sea** `#3a78b0`, **Sun** `#f2b632`: scenery, rivers, and the scrollbar (`forest` on `land`).

### Ink and paper

- **Ink** `#161311`: every outline, body text, and the focus ring. **Ink soft** `#27301a`: secondary text such as ledes on the map.
- **Paper** `#fbfaf5`: every readable surface. **Paper shade** `#ebe3cc`: its cel shade.

### Accent

- **Route** `#d6332a`: the dashed route, reached pins, the red button (shade `#a8241c`). **Stamp** `#c42d23`: rubber stamps and text selection.

### Night

- **Night** `#10233a`: the hero's sky and the browser's `theme-color`. At the end the map rolls down into night again, lit only by the living room's fire.

### Named Rules

**The Cel Shade Rule.** A filled shape gets one flat darker shade along its lower-right edge (an inset box-shadow on boxes, a clipped offset fill in `Icon`), never a gradient.

**The One Red Rule.** Route red means "this way / reached / act". It is not used for errors or decoration.

**The Tokens First Rule.** A colour that belongs to the page (text, surfaces, outlines, the route) comes from a `:root` token. Literal hex is for a drawing's own shades, inside that drawing's component.

## Typography

**Marker font:** Nunito Variable (`--f-marker`), latin and latin-ext subsets only (`src/fonts.css`). Headings use weight 800 with the `INFM 100` and `BNCE 40` axes for the rounded, bouncy letterforms.
**Label font:** Archivo Variable (`--f-label`) at `wdth 70`, for printed captions on forms and tags.

### Hierarchy

All text goes through `src/lib/ui/Text.svelte`:

- **display** (`h1`): `clamp(2.8rem, 12vw, 5.8rem)`, the hero's hello only.
- **title** (`h2`): `clamp(2.6rem, 6.2vw, 5.4rem)`, max 16ch, one per section.
- **heading** (`h3`): `clamp(2rem, 8vw, 2.6rem)`, a name or heading on a card.
- **subheading** (`h4`): 1.3rem / 1.2, a stop's or a visit's title.
- **lede** (`p`): `clamp(1.15rem, 4.6vw, 1.45rem)`, 600, the opening line and speech bubbles.
- **body** (`p`): 1.0625rem / 1.55.
- **small** (`p`): 0.95rem, 600, captions and side notes.
- **label** (`span`): Archivo 0.6875rem, 700, uppercase, 0.08em tracking, 80% opacity.

### Named Rules

**The Eight Variants Rule.** No text size outside `Text`'s variants, except inside a drawing (signs, the flyer strips, map labels) where the size is part of the illustration.

**The Balanced Headings Rule.** Headings `text-wrap: balance`, paragraphs `pretty`, and one-letter Czech words are bound to the next word with a non-breaking space.

## Layout

**Breakpoints:** one main switch at **760px** (`WIDE`), mirrored in CSS and JS. 1024px widens the desktop layout; smaller steps (480, 560, 640, 1100px) tune single components.

- **Sections**: `.section` gives `clamp(72px, 10vw, 128px)` vertical padding and `--pad` sides; `.wrap` centres content at 1120px.
- **Hero**: a full-screen night scene drawn for 1440 wide, cropped from the middle on phones; layers move with a CSS scroll-driven parallax.
- **Journey**: on phones the story cards stack in one column over the map, the route winding through them. From 760px cards alternate left and right and the map gets the gutter beside them (38% of the width, 44% from 1024px). A stop card puts its photo beside the story only when the card is 580px wide (container query).
- **Gallery**: photos pegged on sagging clotheslines, two per line on phones, three on tablets, four on desktop.
- **WriteBar**: on phones and coarse pointers, a "Napište našim lidem" button waits at the bottom edge, 18px above it; it steps aside while the hero, the family section's ask or the contact section is on screen.

## Elevation & Depth

- Depth is cartoon depth: an object on the map casts a soft olive ground shadow (`rgba(40, 60, 15, …)`) below it, as if lying on the map. Buttons are the exception: a short dark drop shadow lifts them off the scene.
- Paper surfaces combine the cel shade (inset), sometimes a white top-left highlight, and the ground shadow.
- Masking tape and clips hold paper onto the scene; tape carries its own small drop shadow.
- Parallax layers (hero forest, clouds over the map, the living-room window) give distance; nearer layers move more.

### Named Rules

**The Lying On The Map Rule.** A shadow falls downward onto the ground, tinted olive (dark only under a button). Nothing glows or floats in mid-air.

## Shapes

- **Outline**: 3px ink on every surface, button, chip and icon part (2–2.5px on small inner frames and quote bubbles).
- **Radii**: paper sheets 10px, buttons 14px, cards 18px, chips and pills 999px, round icon buttons 50%. Speech bubbles use an uneven elliptical radius so they look hand-drawn.
- **Arrow button**: the right end is a pointed signpost tip drawn in SVG, continuing the outline.
- **Tape**: torn zigzag ends, yellow `#f6d37a` with shade `#e0b04a` and a white shine, tilted a few degrees.

## Components

The shared blocks are in `src/lib/ui/`; `kit.html` on the dev server shows each one, numbered.

### Buttons (`Button.svelte`)

- **default**: 60px tall, 1.35rem / 800, ink outline, cel shade along the bottom-right, a dark drop shadow. **Red** (route fill, paper ink) is the call to act; **paper** (paper fill, ink) is the alternative.
- **arrow**: a default button with a signpost tip on the right, for "go this way".
- **round**: icon-only circle, 52px (`--round`), with an `aria-label`.
- **link**: no box, inherits colour, wavy underline, 44px tall hit area.
- All spring on hover and squash on press (`use:bouncy`).

### Surfaces (`Card.svelte`, `.paper-sheet`)

- **card**: paper with cel shade, a white highlight and a ground shadow; the map's story cards.
- **bubble**: wobbly speech bubble for the cats' lines, with a curled tail drawn by the caller.
- **quote**: small green bubble for a quoted verdict.
- `.paper-sheet` in `app.css` is the plain paper for anything else (vet report, sofa drawing), tuned with `--sheet-radius`, `--sheet-shade`, `--sheet-drop`.

### Photos (`Photo.svelte`)

- A paper print with a 9px border (14px at the bottom), ink outline, 6px inner frame, slight tilt, taped at two corners. 4:5 portrait by default.
- Loads from `srcset` (AVIF, WebP, JPEG); a blurred small copy and a red dashed spinner show until the big file arrives. Without a photo a labelled placeholder shows.
- A real photo opens in the lightbox: it lifts off the page, springs up into a big frame, and flies back into its place on close.

### Icons (`Icon.svelte`)

- Hand-drawn 32-unit icons built from parts: a shade fill, the fill nudged up-left over it, an ink outline, optional shine. Tones: paper, red, pink, blue, green, gold, fb, cream, brown, rock, slate.
- Decorative unless given a `label`. The map's pins reuse the `pin` icon's paths.

### Chips

- `.chip`: paper pill with ink outline and bottom shade, 0.95rem / 700. For facts in the hero and country tags on the map.

### Map (`journey/`, `art/`)

- The meadow is painted once; the red dashed route is revealed behind the car as it drives. Pins are cream and dashed until the car reaches them, then pop up red with a shine.
- A stop is faded and lowered with a dashed outline until reached, then pops up and gets taped down.
- Scenery is drawn side-on: mountain ranges, forests, hills, lakes, fields, the farm, Prague's skyline over the river; rivers outlined in ink, dashed borders with country names.

### Figures (`figures/`)

- **CatHead**: the cats' big caricature heads from photo cut-outs (or a drawn face), bobbling on their necks; the same component everywhere (hero, car, sofa, bubbles, living room).
- **CarCard**: a little cartoon van with the two heads riding on top, tilting and bumping along the route.

### Motion

- Springs from `src/lib/motion/springs.js`: `bouncy` for controls, `swing` and `rub` for things that hang or bobble, `springTo` for state changes, `pop` for a one-off bounce, `scrollLinked` for scroll-tied poses. `parallax` drifts layers by their distance from the viewport centre.
- Transforms run on the compositor: poses are x / y / scale / rotate composed into one `transform`.
- CSS transitions use `--ease-out`; overshoot uses `--ease-back`. Colour changes take 0.2s.
- Reduced motion: every action checks `reducedMotion()` per event and stays at rest; CSS loops sit behind `prefers-reduced-motion`; smooth scrolling turns off.

### Named Rules

- **The Inked Outline Rule.** Every surface, control and map object has an ink outline; only link buttons, text and the blurred far layers of a scene go without.
- **The Spring Not Tween Rule.** Interactive motion is a spring from `springs.js`, not a CSS keyframe or a duration-based tween.
- **The Taped Paper Rule.** Readable content sits on paper attached to the scene (tape, peg, clip), not on a free-floating panel.

## Do's and Don'ts

### Do:

- **Do** outline in 3px ink and shade flat along the lower-right edge.
- **Do** take page colours from the `:root` tokens in `app.css`.
- **Do** set every string through `Text` with one of its eight variants.
- **Do** use `Button`, `Card`, `Photo`, `Icon`, `Tape` and `.chip` before drawing a new piece; check `kit.html` first.
- **Do** cast shadows downward in olive, as if onto the map.
- **Do** make things that can be touched wobble with `bouncy` or `swing`, and keep them still under reduced motion.
- **Do** keep a 3px dashed ink focus outline (`app.css`) on every control.
- **Do** design for a 390px phone first; switch layout at 760px.

### Don't:

- **Don't** use gradients on objects, glassy or blurred panels, or neutral grey drop shadows.
- **Don't** use route red for anything but the route, reached pins, stamps and the call to act.
- **Don't** add paw prints, pastel shelter styling or a photo hero.
- **Don't** add a third font or set Archivo for anything but labels.
- **Don't** animate with a scroll listener of your own or a duration tween where a spring exists.
- **Don't** put a bare `<img>` on the page; photos go through `Photo`.
