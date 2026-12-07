# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Svelte (user-pinned: "simple lightweight app — use Svelte"). Vite + Svelte 5, static build, no backend.

## Users

Czech-speaking people, mostly arriving on a phone from an Instagram story, a shared link or a friend's message. They are deciding whether they could give two young cats a home. Secondary: friends and family following the rescue story.

## Product Purpose

A one-page story site that finds a new home for two rescued kittens. It tells how they were found, how they travelled from Croatia to Prague, why they can't stay, and how to get in touch. Success = a serious adopter writes an email or an Instagram DM.

## Positioning

Not an adoption listing. The cats narrate their own road trip in first person, so the visitor gets to know them as characters before being asked to adopt them.

## Operating Context

- The cats: siblings, a boy and a girl, 7–9 months old on 4 November 2026. The site counts their age on from that day (`ageOn` in `src/content.js`), and rebuilds weekly so the search texts follow.
- Names (chosen after the trip): boy **Velebit** ("Velík"), girl **Poljana** ("Polly").
- Found in the forest of the Velebit mountains, Croatia, at the family's Airbnb apartment: cold nights, hungry, they came to the door. The host believes someone dumped them there. The family were the last guests of the season and the host doesn't live there, so nobody would have looked after them.
- Route: Velebit (HR) → the vet in Gospić (HR) → a few days near Poljana (SI) → through Austria → Prague (CZ), about 810 km.
- The rescuing family in Prague has two dogs and a cat allergy, so the kittens can't stay.
- Adoption: only together, to one home. They are inseparable and are not split up.

## Capabilities and Constraints

- Language: Czech only.
- Mobile-first; must work great on phones.
- Journey stops live in data so a new stop is one entry.
- Contact: e-mail and Instagram DM only; no form, no backend.

## Brand Commitments

- Narrated by the two cats, first person, warm and a bit cheeky.
- Road-trip framing: a cartoon van carrying the two of them drives the route as you scroll.

## Evidence on Hand

- Health (confirmed by the user): vet-checked, dewormed, deflead, ears cleaned. Not vaccinated yet: don't claim any vaccination, and don't mention that they aren't vaccinated. Velík (the boy) is neutered. Polly isn't: don't mention her neutering.
- Together (confirmed by the user): they love each other and play together every day; the family won't split them.
- Money (confirmed by the user): every vet visit is paid by the family, and they want nothing for the cats (no adoption fee or contribution), only a good home.
- The photos are real, supplied by the user. Do not invent chipping, vaccination, character traits as facts, or dates.

## Product Principles

1. The cats are the narrators; the humans are supporting characters.
2. Every section moves the visitor closer to "I could take them".
3. Honest about why they need a home and what is known about them.
4. Adding a stop or a photo is a data edit, not a design change.

## Features

The page in order, top to bottom. Facts come from `src/content.js`; each section's copy lives in its component.

### Hero

Night forest under Velebit, the two of them looking at a lit window. Headline "Ahoj, jsme Velík a Polly.", a lede and fact chips (siblings, age, character, free adoption, where they are now: Prague 6). The copy says where the cats are, never that the new family must live in Prague. Primary button "Jak jsme se sem dostali" goes to `#cesta`; the quieter link "Poznejte nás" goes to `#kotata`. The share button sits in the corner.

### Sharing

The hero's "Sdílet" opens the phone's share sheet where there is one; elsewhere it drops a note with WhatsApp, Facebook, e-mail and copy link. The flyer in the contact section (`#sdilet`) offers the same as tear-off strips, plus the share sheet where available. Copying the link confirms it with a small tag. Share text is `site.share`.

### Journey (`#cesta`)

One card per entry in `stops`, in order, beside a cartoon map. The lede gives the total kilometres. As the page scrolls the van drives the route; each stop's card pops open and its pin turns red when the van arrives. Distance signs, detours (`detour`), country borders (`country`, `via`) and scenery (`doodle`) come from the stop data. Adding a stop is one object in `stops`.

### Why they need a home

"Tady zůstat nemůžeme": the two cats talk it over in speech bubbles beside a drawing of a crowded sofa; the reasons (two dogs, an allergy) are in bold. It ends with "Napište našim lidem" (to `#domov`) and "Nejdřív nás poznejte" (to `#kotata`).

### The cats (`#kotata`)

An open storybook, one cat a page: photo (tap opens it big), name, luggage tags (sex, age, who they're named after, neutering only where done) and the cat's own lines (`cats[].says`). A photo-booth strip shows the two together, then "Jen spolu": adopted only together, to one home.

### Gallery

Photos from `gallery` pegged on clotheslines, each with a caption. Tapping one opens the lightbox on it.

### Vet report

A clipboard report from `vet`: each visit with its place, what was done and a quote, five hearts, and the bill stamped paid (`vet.paid`).

### Contact (`#domov`)

A living room lit by its fire. The back of a postcard asks for a few lines (where you live, who lives with you, one cat or both). "Pošlete e-mail" opens a pre-filled message to `domov@` the site's domain; "Ozvěte se na Instagramu" opens the account. The family wants nothing for the cats. The address and account come from the build variables `SITE_URL` and `SITE_INSTAGRAM`; without both the contact is a placeholder and the page is not indexed.

### Write-to-us button

On phones and touch screens a "Napište našim lidem" button waits at the bottom edge, linking to `#domov`. It steps aside while the hero, the family section's button or the contact section is on screen.

### Lightbox

One photo at a time, opened from any real photo. Arrow keys and swipes step through the set and wrap around; Escape, the close button or a click outside closes it, and focus returns to the photo it came from.

### Poster and Instagram story

Off the site: `npm run poster` makes an A4 poster for noticeboards ("Koťata zdarma do dobrých rukou", the photo of the two of them, three facts, a QR code to the site and tear-off strips with the address) and a 1080×1920 Instagram story with room for the link sticker. Visits from the poster's QR code arrive with `?ref=plakat`.

### Search, previews and counting

The page is prerendered, so crawlers and link previews read the whole story without JavaScript. Title, description, Open Graph, JSON-LD, `llms.txt` and `robots.txt` come from `site`; with `SITE_URL` also the canonical link, `og:image`, `sitemap.xml` and `ai-catalog.json`. GoatCounter counts visits without cookies, plus clicks on e-mail, Instagram, each share option and opened photos.
