# Velík a Polly hledají domov

> One-page story site in Czech where two rescued kittens narrate their road trip and ask for a home. Svelte 5 + Vite, prerendered to static HTML and hydrated; no backend. Hosted on GitHub Pages behind a CDN.

## Source-of-truth docs

@PRODUCT.md

@DESIGN.md

`PRODUCT.md` says what the site tells and does and which facts about the cats may be claimed; `DESIGN.md` says how it looks and moves. Read the relevant one before changing copy, a section or a visual.

- **IMPORTANT: if a request contradicts either file, stop before writing the conflicting code.** Quote the rule, say how the request differs, and ask which way to go. Never pick for the user. If confirmed, implement it _and_ update the file in the same change.
- **IMPORTANT: never put a fact about the cats on the page that `PRODUCT.md` § Evidence on Hand doesn't back** (health, vaccination, neutering, age, character). This includes `site` in `src/content.js`, which feeds search engines, `llms.txt` and JSON-LD.
- Update `PRODUCT.md` when a feature ships and `DESIGN.md` when a new visual pattern ships, in the same change.

## Commands

Node `^20.19.0 || >=22.12.0` (CI uses 22).

```bash
npm run dev      # dev server on :5173; also encodes photos/ and re-encodes on change
npm run build    # encode photos → vite build → SSR build into .ssr/ → prerender dist/index.html
npm test         # vitest run (tests/*.test.js); encodes photos first via tests/global-photos.js
npm run check    # svelte-check --threshold error (types from // @ts-check and JSDoc)
npm run photos   # encode photos/ → public/photos/ + src/photos.json, alone
npm run og       # redraw public/og.png in headless Google Chrome (CHROME= overrides the path)
npm run poster   # posters/plakat.pdf (A4, QR code) + posters/instagram-story.png; needs SITE_URL, SITE_INSTAGRAM; git-ignored
npm run icons    # redraw public/favicon.svg from the cats' heads, then public/apple-touch-icon.png
```

- **A change isn't done until `npm run check`, `npm test` and `npm run build` pass.** CI runs the same three and publishes nothing if one fails. There is no linter or formatter: match the surrounding code.
- `/kit.html` on the dev server is a numbered review sheet of every building block (`src/kit/`). It is dev-only: `scripts/prerender.js` fails the build if any page other than `index.html` lands in `dist/`.
- `SITE_URL` and `SITE_INSTAGRAM` come from a git-ignored `.env` locally (README § Publishing); without them the contact is a placeholder.

## Map

```
src/
├── content.js           facts and data: site (SEO/share copy), contactFrom, cats, stops, gallery, vet
├── App.svelte           the page: Hero, then <main> Journey, Family, Cats, Gallery, Vet, Contact; WriteBar, Lightbox
├── main.js              hydrates the prerendered page (mounts in dev); starts click tracking
├── entry-server.js      SSR entry for scripts/prerender.js
├── app.css, fonts.css   global tokens, base styles, .paper-sheet / .chip / .section / .wrap; the two fonts
├── kit/                 the dev-only review sheet behind kit.html
└── lib/
    ├── sections/        one component per page section; journey/, cats/, contact/ hold their parts
    ├── ui/              Text, Button, Card, Icon, Photo, Tape: the shared building blocks
    ├── figures/         CatHead, Kittens, CarCard: the drawn cats and the car
    ├── art/             map geometry (route, spline, meadow, odometer, scenery, forest, random) + Doodle.svelte
    ├── motion/          viewport.js (reduced motion, WIDE, one scroll listener), springs.js, parallax.js
    ├── chrome/          Lightbox, ShareButton, WriteBar: page-level UI outside the sections
    └── services/        lightbox opener, photo srcset lookup, sharing, GoatCounter tracking
scripts/                 build steps: encode-photos.js, prerender.js
vite/                    Vite plugins: seo.js (head tags, llms.txt, robots, sitemap…), dev-photos.js
tools/                   hand-run generators: og.js, icons.js, poster.js
photos/                  original photos (input); public/photos/ and src/photos.json are generated
tests/                   vitest, one file per module group
```

## Where things live

- **Data vs copy**: facts, lists and photos are in `src/content.js` (its comments are Czech, for whoever edits the data); a section's own title, intro and captions are in its component, next to the drawing they go with. Don't move copy between the two.
- **A new journey stop is one object in `stops`**: the route, pins, scenery (`doodle`), borders (`via`), detours and distances redraw from it. Never hand-place a stop in `Journey.svelte`.
- **Photos**: originals go in `photos/`; reference them as `/photos/<name>.<ext>` in `content.js`. Render through `Photo` (srcset from `src/photos.json`, tape, lightbox), never a bare `<img>`. Head cut-outs for `CatHead` are transparent PNG/WebP set as `cats[].head`.
- **Geometry is plain JS** in `src/lib/art/` (seeded with `rng`, so it's deterministic and testable); components only measure the page and draw the result.
- SEO, Open Graph, JSON-LD, `llms.txt`, `robots.txt`, `sitemap.xml` and `ai-catalog.json` are all generated by `vite/seo.js` from `content.js`; don't hand-write them into `index.html` or `public/`.

## Code rules

- Plain JavaScript with `// @ts-check` and JSDoc types at the top of every module and component script; `jsconfig.json` is not strict. Shapes of `content.js` are typedefs at its top.
- Svelte 5 runes only (`$props`, `$state`, `$derived`, `$effect`, `$bindable`); props destructured with a JSDoc `@type`. Components take `class` and spread `...rest`; style a passed class from the parent with `:global()`.
- Every string goes through `Text` with a `variant`; buttons and links through `Button`; icons through `Icon` (`name` from `ICONS`); surfaces through `Card` or `.paper-sheet`. Check `src/kit/Kit.svelte` before drawing something new.
- **Motion goes through `src/lib/motion/`**: `bouncy`, `swing`, `rub`, `springTo`, `pop`, `scrollLinked`, `parallax`. Scroll work subscribes to `onScrollFrame`; never add a scroll listener of your own. Read `reducedMotion()` per event or frame, never once at mount.
- The phone/wide switch is `WIDE` (`(min-width: 760px)`) in JS and the same 760px in CSS.
- **SSR-safe**: the page is prerendered, so no `window`, `document`, `matchMedia` or `navigator` during render; use them in actions, `$effect` or event handlers. What only the browser knows (share sheet, page URL) renders after hydration.
- Comments say why, in plain English, above the code they explain. No TODOs, no history.
- Code and comments are English; visible copy is Czech. Keep ` ` / `&nbsp;` after one-letter Czech words (`a`, `v`, `z`, `k`) so they don't end a line.

## Tests

- Vitest; `tests/<area>.test.js`. Pure modules are tested directly; components that need a DOM add `// @vitest-environment happy-dom` at the top (see `lightbox.test.js`). `ssr.test.js` renders the whole page as the build does.
- `content.test.js` guards what the site assumes about `content.js`; `photos.test.js` checks every photo the page asks for has its encoded files. Adding a stop, cat or photo must keep both green.
- Build-script tests write to temporary folders, never to the real `photos/` or `public/`.

## Don't touch

- Generated: `public/photos/`, `src/photos.json`, `dist/`, `.ssr/`. Edit `photos/` or the script instead.
- `public/og.png`, `public/favicon.svg`, `public/apple-touch-icon.png`: change `tools/og.js` / `tools/icons.js` and rerun them.
- `.impeccable/`: state of the design tool that produced the look.
- Never commit `.env`, the site's domain or the Instagram handle: they stay in variables.

## Git and deploy

- Commit subjects are one plain sentence saying what changed for the visitor (`The car straightens up over the last stretch and parks in Prague level`); docs-only commits use `docs: …`.
- Every push to `main` builds, checks, tests and deploys to GitHub Pages (`.github/workflows/deploy.yml`), then purges the CDN. Work on a branch; merging to `main` publishes.

## Keeping these instructions current

When a correction shows a line here was missing, wrong or misread, fix that line in the same turn and say so in one line. Route it: tooling and workflow → this file; what the site says or does → `PRODUCT.md`; how it looks → `DESIGN.md`. Describe the current state only: no dates, no "previously".
