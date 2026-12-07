# Velík a Polly hledají domov

One-page story site (Svelte 5 + Vite, static).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static files in dist/
npm test         # vitest: content.js, the map, motion, sharing, SEO, the prerendered page, the photo files
npm run check    # type checking (svelte-check)
```

## Where to change things

The facts and data live in `src/content.js`; each section's own words (its title, intro and captions) sit in its component in `src/lib/sections/`, next to the drawing they go with. In `src/content.js`:

- **Contact:** the domain and the Instagram account aren't in the repo. The build takes them from
  `SITE_URL` (e.g. `https://www.domena.cz`) and `SITE_INSTAGRAM` (the handle, without `@`): GitHub
  Actions variables for the published site, a `.env` file (git-ignored) locally. The e-mail is
  `domov@` + the domain without `www.` (every address on the domain is forwarded to a personal inbox); the
  pre-filled message and the rest are `contactFrom` in `src/content.js`. Without both variables the
  contact is a placeholder and the page carries `noindex, nofollow`. The e-mail button opens a pre-filled message; there is no backend.
- **Photos:** put the original files in `photos/` (project root) and set `photo: '/photos/name.jpg'` on the matching cat, stop or gallery entry. Until then a labelled placeholder shows. Stop and cat photos are 4:5 portrait.
  `scripts/encode-photos.js` turns each original into several widths (320–1920 px) in AVIF and WebP, plus a JPEG fallback (PNG for cut-outs with transparency), straightened and with metadata such as GPS stripped. The site loads them through `srcset`, so a phone gets a small file and the opened photo (lightbox) a large one, with the small one shown blurred until it arrives. It runs first in `npm run build` (before Vite) and on `npm run dev` (also when you add a photo while it runs), and only re-encodes changed photos; `npm run photos` runs it alone. `public/photos/` and `src/photos.json` are generated: don't edit them.
- **Journey stops:** the `stops` array. Add one object where it belongs in the order; the loopy route, pins, scenery (`doodle`), detours (`detour`), border lines (`country`, `via`) and distance signs redraw automatically. There's a commented-out vet stop to copy.
- **Cat heads:** `cats[].head`. The big bobbling caricature heads (hero, car, package card, living room, stamp, speech tags) all come from one component, `src/lib/figures/CatHead.svelte`. Until you add a photo they show a drawn face. Best is a PNG or WebP with a transparent background, just the head with ears (like `/photos/velik-hlava-3.webp`, the file itself in `photos/`); a photo without transparency is cropped to a circle.
- **Cats' lines:** `cats[].says`. These are drafts; rewrite them to match their real personalities.
- **Health:** `vet`: the verdict, what was paid for and the visits.
- **Search and sharing:** `site`: the page title and description search engines show, the longer
  story for AI assistants, and the text sent when someone shares the page.

## Pictures made by tools

- **Link preview and icons:** `public/og.png` (what Facebook, WhatsApp and Messenger show for a shared link) is drawn by `npm run og` from a photo and the page's font, in headless Google Chrome; change the photo, crop or words in `tools/og.js`. `npm run icons` draws the tab icon `public/favicon.svg` from the cats' head photos, and from it `public/apple-touch-icon.png` for the iPhone home screen.
- **Poster and Instagram story:** `npm run poster` writes `posters/plakat.pdf`, an A4 poster with a QR code and tear-off strips for noticeboards (vets, pet shops, houses), and `posters/instagram-story.png` (1080×1920, room for the link sticker). It needs `SITE_URL` and `SITE_INSTAGRAM` and stays out of git, since both carry the site's address; the QR code opens the site with `?ref=plakat`, so GoatCounter lists poster visits as their own referrer. Words and layout are in `tools/poster.js`.

`kit.html` is a review page of the site's building blocks, for the dev server only. The build contains just the landing page (`dist/index.html`); `npm run build` fails if any other page ends up in `dist/`.

## Publishing

Every push to `main` builds the site on GitHub Actions (`.github/workflows/deploy.yml`) and publishes
`dist/` to GitHub Pages at https://marceljager.github.io/cats/; visitors get it on the CDN's
domain in front. The build uses relative URLs, so the same files
work in both places.

- GitHub → Settings → Pages → Source: **GitHub Actions** (once).
- GitHub → Settings → Secrets and variables → Actions → Variables: `SITE_URL` = the public address
  (the CDN domain) and `SITE_INSTAGRAM` = the Instagram handle. `SITE_URL` makes the absolute links
  a shared link's preview needs (og:image, og:url, canonical, sitemap.xml, ai-catalog.json); together
  they make the contact and let search engines index the page.
- CDN: origin `https://marceljager.github.io` with the path `/cats/`, sending the origin's own host
  name. Cache `index.html` for minutes, everything else for long.
- Visits: GoatCounter at https://marceljager.goatcounter.com (the script in `index.html`, no cookies, so
  no consent banner). Besides page views it counts clicks as events, named on each counted link (`data-track`, in the contact card and `src/lib/services/share.svelte.js`):
  `napsat-email`, `instagram`, `sdilet-*` (WhatsApp, Facebook, e-mail, phone, copied link) and
  `foto` (a photo opened). Visits from localhost aren't counted.
- Purge after deploy: secrets in the `production` environment, `CDN_PURGE_URL` (the CDN's purge-all
  API address, resource ID included) and `CDN_API_TOKEN`. Every deploy ends by clearing the CDN cache.
