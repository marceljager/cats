// Things to hand out off the site, both written to posters/ (git-ignored: the QR code and the text carry
// the site's address, which stays out of the repo):
//   plakat.pdf            an A4 poster for noticeboards (vets, pet shops, houses), with a QR code to the
//                         site and tear-off strips; mostly white paper, so it prints cheaply
//   instagram-story.png   a 1080×1920 story, with room at the bottom for Instagram's link sticker
// Needs SITE_URL and SITE_INSTAGRAM (.env or the environment), like the build.
//   npm run poster
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import QRCode from 'qrcode';
import { loadEnv } from 'vite';
import { site, cats, contactFrom } from '../src/content.js';
import { CHROME, cropPhoto, font, shoot } from './og.js';

const root = new URL('../', import.meta.url);

/** @typedef {{ url: string, host: string, email: string, instagram: string, qr: string, photo: Buffer }} Poster */

// the facts both pictures list: only what PRODUCT.md § Evidence on Hand backs
const facts = [
  `Jsme sourozenci, kluk a&nbsp;holka, ${cats[0].age}`,
  'Jsme po veterině: odčervení, odblešení, Velík je vykastrovaný',
  'Chceme jen spolu, jsme nerozluční',
];
// the cats say it themselves, as in the page's hero; the "a" stays with the name after it
const headline = 'Ahoj, jsme Velík a&nbsp;Polly. Hledáme domov.';

// the parts both pictures share: the page's font, a polaroid of the two of them taped on, the red pill
const base = (photo) => `<meta charset="utf-8">
<style>
  @font-face { font-family: Nunito; font-weight: 200 1000; src: url("file://${font('nunito-latin-wght-normal.woff2')}") format("woff2"); }
  @font-face { font-family: Nunito; font-weight: 200 1000; src: url("file://${font('nunito-latin-ext-wght-normal.woff2')}") format("woff2"); unicode-range: U+0100-024F, U+1E00-1EFF; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  body { font-family: Nunito, sans-serif; color: #161311; -webkit-font-smoothing: antialiased; overflow: hidden; }
  h1 { font-weight: 900; line-height: 1; letter-spacing: -0.02em; text-wrap: balance; }
  .pill { display: inline-block; background: #d6332a; color: #fbfaf5; border: 4px solid #161311; border-radius: 14px; box-shadow: inset -4px -5px 0 #a8241c; font-weight: 900; line-height: 1.1; }
  .print { position: relative; background: #fbfaf5; border: 4px solid #161311; border-radius: 10px; box-shadow: inset -6px -7px 0 #ebe3cc; }
  .shot { display: block; width: 100%; aspect-ratio: 1; background: url("data:image/jpeg;base64,${photo.toString('base64')}") center / cover; border: 3px solid #161311; border-radius: 6px; }
  .tape { position: absolute; top: -20px; left: 50%; width: 30%; height: 40px; translate: -50%; rotate: -6deg; background: #f6d37a; border: 3px solid #161311;
    box-shadow: inset 0 -6px 0 #e0b04a; clip-path: polygon(0 0, 100% 0, 97% 25%, 100% 50%, 97% 75%, 100% 100%, 0 100%, 3% 75%, 0 50%, 3% 25%); }
  ul { list-style: none; display: grid; }
  li { display: flex; align-items: baseline; font-weight: 800; line-height: 1.2; }
  li::before { content: ""; flex: none; width: .5em; height: .5em; margin-right: .5em; translate: 0 -.08em; border: 3px solid #161311; border-radius: 50%; background: #d6332a; }
</style>`;

/** @param {Poster} p */
export function posterPage({ host, email, instagram, qr, photo }) {
  return `<!doctype html>${base(photo)}
<style>
  @page { size: A4; margin: 0; }
  body { width: 210mm; height: 297mm; display: flex; flex-direction: column; background: #fbfaf5; }
  main { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 20px; padding: 36px 48px 0; text-align: center; }
  .pill { font-size: 34px; padding: 10px 26px 12px; rotate: -2deg; }
  h1 { font-size: 56px; }
  .print { width: 260px; padding: 14px 14px 38px; rotate: 3deg; margin-top: 8px; }
  ul { gap: 8px; font-size: 25px; text-align: left; }
  .reach { display: flex; align-items: center; gap: 26px; margin-top: auto; margin-bottom: 26px; padding: 16px 26px 16px 16px; border: 4px solid #161311; border-radius: 18px; text-align: left; }
  .qr { width: 150px; height: 150px; flex: none; }
  .qr svg { display: block; width: 100%; height: 100%; }
  .reach b { display: block; font-size: 26px; font-weight: 900; line-height: 1.15; }
  .reach .host { display: block; margin: 6px 0 4px; font-size: 30px; font-weight: 900; color: #d6332a; }
  .reach small { font-size: 18px; font-weight: 700; }
  /* the tear-off strips: the address on each, cut lines between them */
  .strips { display: flex; height: 170px; border-top: 3px dashed #161311; }
  .strips span { flex: 1; padding: 10px 4px; writing-mode: vertical-rl; rotate: 180deg; border-left: 2px dashed #161311; font-size: 14px; font-weight: 800; line-height: 1.15; text-align: center; overflow-wrap: anywhere; }
  .strips span b { display: block; font-weight: 900; white-space: nowrap; }
</style>
<main>
  <p class="pill">Koťata zdarma do dobrých rukou</p>
  <h1>${headline}</h1>
  <figure class="print"><span class="tape"></span><span class="shot"></span></figure>
  <ul>${facts.map((f) => `<li>${f}</li>`).join('')}</ul>
  <div class="reach">
    <div class="qr">${qr}</div>
    <div>
      <b>Celý náš příběh, fotky a&nbsp;kontakt:</b>
      <span class="host">${host}</span>
      <small>Instagram @${instagram} · ${email}</small>
    </div>
  </div>
</main>
<div class="strips">${`<span><b>Koťata zdarma</b> ${host}</span>`.repeat(8)}</div>`;
}

/** @param {Poster} p */
export function storyPage({ host, photo }) {
  return `<!doctype html>${base(photo)}
<style>
  body { width: 1080px; height: 1920px; display: flex; flex-direction: column; align-items: center; gap: 48px; padding: 150px 80px 0; background: #10233a; color: #fbfaf5; text-align: center; }
  .pill { font-size: 48px; padding: 12px 32px 14px; rotate: -2deg; }
  h1 { font-size: 104px; text-shadow: 0 6px 0 rgba(5, 9, 15, .6); }
  .print { width: 700px; padding: 26px 26px 80px; rotate: 3deg; box-shadow: inset -6px -7px 0 #ebe3cc, 0 26px 30px -14px rgba(0, 0, 0, .65); }
  .tape { height: 50px; top: -26px; }
  ul { gap: 14px; font-size: 42px; text-align: left; }
  li::before { border-color: #fbfaf5; }
  /* where the link sticker goes */
  .link { margin-top: 10px; font-size: 40px; font-weight: 800; opacity: .9; }
</style>
<p class="pill">${site.tagline}</p>
<h1>${headline}</h1>
<figure class="print"><span class="tape"></span><span class="shot"></span></figure>
<ul>${facts.map((f) => `<li>${f}</li>`).join('')}</ul>
<p class="link">Celý náš příběh: ${host}</p>`;
}

/** @param {Record<string, string | undefined>} env */
export async function posterData(env) {
  const contact = contactFrom(env);
  if (contact.placeholder) throw new Error('poster: set SITE_URL and SITE_INSTAGRAM (.env or the environment) first, the poster points at the real site');
  const site = new URL(env.SITE_URL ?? '');
  // ?ref= shows the poster's visits as their own referrer in GoatCounter
  const url = new URL('?ref=plakat', site).href;
  const qr = await QRCode.toString(url, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#161311', light: '#0000' } });
  return { url, host: site.hostname, email: contact.email, instagram: contact.instagram, qr, photo: await cropPhoto() };
}

// prints the page to an A4 PDF with headless Chrome
async function printPdf(html, out) {
  const page = join(tmpdir(), `poster-${process.pid}.html`);
  await writeFile(page, html);
  try {
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=3000', `--print-to-pdf=${out}`, `file://${page}`], { stdio: ['ignore', 'ignore', 'pipe'] });
  } catch (err) {
    throw new Error(`poster: Chrome couldn't print the PDF (${CHROME})\n${String(err.stderr || '').trim() || err.message}`, { cause: err });
  } finally {
    await rm(page, { force: true });
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const data = await posterData(loadEnv('production', fileURLToPath(root), 'SITE_'));
  const dir = fileURLToPath(new URL('posters/', root));
  await mkdir(dir, { recursive: true });
  await printPdf(posterPage(data), join(dir, 'plakat.pdf'));
  await shoot(storyPage(data), join(dir, 'instagram-story.png'), 1080, 1920);
  console.log(`poster: wrote posters/plakat.pdf and posters/instagram-story.png (QR → ${data.url})`);
}
