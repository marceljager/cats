// Fakta a fotky webu: koťata, zastávky, galerie, veterinář, kontakt a texty pro vyhledávače a sdílení.
// Texty jednotlivých sekcí (nadpisy, úvody, popisky) jsou přímo v jejich komponentách v
// src/lib/sections/. Fotky (originály) dejte do složky photos/ v kořeni projektu a u položky
// nastavte photo: '/photos/nazev.jpg'. Zmenšené verze (AVIF, WebP, JPEG) se vyrobí samy při
// npm run dev / npm run build. Dokud je photo null, ukáže se zástupný rámeček.

// @ts-check
// Tvar dat (kontroluje ho npm run check a npm test):
/**
 * @typedef {{ x: number, y: number, w: number, ratio: number }} HeadFrame
 * @typedef {{ id: string, name: string, sex: 'kluk' | 'holka', age: string, namedAfter: string,
 *   namedIcon: 'mountains' | 'pin', neutered?: string, photo: string | null, photoHint: string,
 *   head: string | null, headFrame?: HeadFrame, fur?: string, says: string }} Cat
 * @typedef {{ label: string, icon: 'lookout' | 'rest' }} Detour
 * @typedef {{ id: string, place: string, country: string, km: number, title: string, story: string[],
 *   photo: string | null, photoHint: string, doodle?: import('./lib/art/scenery.js').PlaceKind,
 *   via?: string[], detour?: Detour }} Stop
 * @typedef {{ photo: string | null, orientation: 'portrait' | 'landscape' | 'square', caption: string, hint: string }} GalleryPhoto
 * @typedef {{ place: string, title: string, done: string[], who: string, quote?: { text: string, lang: string } }} VetVisit
 */

// Věk koťat: kolik jim bylo měsíců ke dni ageAsOf. Web od toho dne přičítá uplynulé měsíce sám
// (a každý týden se znovu sestaví), takže věk roste. Až budete znát přesnější věk, změňte obě hodnoty.
const ageAsOf = '2026-11-04';
const ageMonths = [7, 9];

/**
 * The age on a given day: the whole months since ageAsOf, added to both ends of the range ('8–10 měsíců').
 * They're always five months or older, so the plural is always "měsíců".
 * @param {Date} today
 */
export function ageOn(today) {
  const asOf = new Date(`${ageAsOf}T12:00`);
  const months = (today.getFullYear() - asOf.getFullYear()) * 12 + today.getMonth() - asOf.getMonth() - (today.getDate() < asOf.getDate() ? 1 : 0);
  // word joiners keep the range on one line
  return `${ageMonths[0] + months}\u2060–\u2060${ageMonths[1] + months}\u00a0měsíců`;
}
const age = ageOn(new Date());

// Jak web vidí vyhledávače a náhledy sdílených odkazů. title a description mají délku pro výsledek
// vyhledávání (asi 60 a 155 znaků) a začínají tím, co lidi hledají („koťata zdarma Praha“, „kocourek
// a kočička k adopci“); story je delší verze pro strojová shrnutí (JSON-LD, llms.txt);
// share je text zprávy, když nás někdo pošle dál (WhatsApp, e-mail, sdílení z telefonu).
export const site = {
  name: 'Velík a Polly hledají domov',
  title: 'Koťata zdarma k adopci, Praha – Velík a Polly',
  description: `Kocourek a kočička (${age}), sourozenci zachránění v Chorvatsku, hledají společný domov. Zdarma k adopci, teď jsou v Praze 6. Odčervení, zvyklí na psy.`,
  story: `Dvě koťata (kluk a holka, ${age}) z chorvatského pohoří Velebit hledají domov. Jsou mazlivá, pořád u lidí a nebojí se ani psů. Odčervená, odblešená, po veterinární kontrole, kocourek je vykastrovaný. Aktuálně jsou v Praze 6 – zdarma do dobrých rukou, jen oba spolu do jednoho domova.`,
  // llms.txt: jak web shrne strojům (úvod a věta pod koťaty); ai-catalog.json: otázky, na které web odpovídá
  llms: {
    intro: 'Jednostránkový web, kde dvě zachráněná koťata (sourozenci, kluk a holka) hledají nový domov v Česku. Vyprávějí sama za sebe.',
    together: 'Jen spolu: jsou nerozluční, pořád si spolu hrají, a proto je nerozdělujeme.',
  },
  queries: {
    page: ['Která koťata v Praze hledají domov?', 'Jak adoptovat Velíka a Polly?'],
    llms: ['Kolik je Velíkovi a Polly let a jsou zdraví?', 'Odkud koťata Velík a Polly pocházejí?'],
  },
  // obrázek náhledu odkazu (public/og.png, npm run og): popisek pro čtečky a řádek pod nadpisem
  image: { alt: 'Velík a Polly, dvě koťata, která hledají domov' },
  tagline: 'zdarma do dobrých rukou',
  // ověření webu v Seznam Webmasteru (search.seznam.cz/webmaster): obsah meta značky seznam-wmt
  seznamWmt: 'nAViUHRrEonsntQddUlBlWyRYkdYS18o',
  share: {
    heading: 'Pomozte nám najít domov',
    text: 'Velík a Polly hledají domov – koťata zdarma k darování, teď jsou v Praze. Nevíte o někom?',
    subject: 'Víte o domově pro dvě koťata?',
  },
};

// Kontakt. Doména a Instagram nejsou v repozitáři: dává je build z proměnných prostředí
// (GitHub → Settings → Secrets and variables → Actions → Variables, lokálně soubor .env):
//   SITE_URL        adresa webu, např. https://www.domena.cz; e-mail je pak domov@domena.cz (bez www)
//   SITE_INSTAGRAM  účet na Instagramu (bez @)
// Bez nich je kontakt zástupný (placeholder): odkaz na Instagram nevede nikam a web má noindex.
// mail = předvyplněný e-mail, který se otevře po kliknutí na tlačítko.
/** @param {{ SITE_URL?: string, SITE_INSTAGRAM?: string }} env */
export function contactFrom(env) {
  // the mail domain is the site's without its www.
  const host = env.SITE_URL ? new URL(env.SITE_URL).hostname.replace(/^www\./, '') : '';
  const instagram = (env.SITE_INSTAGRAM ?? '').replace(/^@/, '');
  return {
    email: `domov@${host || 'example.cz'}`,
    instagram: instagram || 'kocky.z.velebitu',
    placeholder: !host || !instagram,
    mail: {
      subject: 'Domov pro Velíka a Polly',
      body: 'Ahoj Velíku a Polly,\n\nrádi bychom vám oběma dali domov.\n\nKde bydlíme:\nKdo u nás žije (lidi i zvířata):\nNěco o nás:\n\n',
    },
  };
}

// import.meta.env: in the browser and server builds, Vite fills in the SITE_ variables (envPrefix in
// vite.config.js); in plain Node (vite.config.js loading this file) there is none, and vite/seo.js
// calls contactFrom itself
export const contact = contactFrom(import.meta.env ?? {});

/** @type {Cat[]} */
export const cats = [
  {
    id: 'velik',
    name: 'Velík',
    sex: 'kluk',
    age,
    // na visačce „Jméno po“: krátký text a ikonka (mountains | pin)
    namedAfter: 'Velebit',
    namedIcon: 'mountains',
    // čtvrtá visačka „Kastrace“ (u koček, které už jsou vykastrované)
    neutered: 'vykastrován',
    photo: '/photos/velik.jpg',
    photoHint: 'Velík zblízka',
    // fotka hlavy pro kreslené postavičky (hero, auto, obývák…). Nejlépe PNG nebo WebP s průhledným
    // pozadím, jen hlava s ušima, jako '/photos/velik-hlava-3.webp'. Fotka bez průhlednosti se
    // ořízne do kruhu.
    // headFrame říká, kde na fotce je obličej, aby seděl na místo kresleného:
    //   x, y = střed obličeje (0–1 zleva a shora), w = šířka obličeje (0–1 šířky fotky),
    //   ratio = šířka / výška celé fotky
    head: '/photos/velik-hlava-3.webp',
    headFrame: { x: 0.5, y: 0.67, w: 0.88, ratio: 582 / 633 },
    says: `Jsem Velík, celým jménem Velebit, podle hor, kde nás lidi našli. Jsem kocourek, je mi ${age}, jsem ten silnější a průbojnější brácha. Polly je moje menší ségra. Nejradši jsem u lidí – na klíně, u nohou, prostě všude, kde jsou. Jsem moc hravý, hrajeme si často se ségrou, ale nejradši mám, když si se mnou hrajou lidi. Jo, a psů se nebojím.`,
  },
  {
    id: 'polly',
    name: 'Polly',
    sex: 'holka',
    age,
    namedAfter: 'Poljana',
    namedIcon: 'pin',
    photo: '/photos/polly.jpg',
    photoHint: 'Polly zblízka',
    head: '/photos/polly-hlava.webp',
    headFrame: { x: 0.53, y: 0.58, w: 0.76, ratio: 645 / 669 },
    // barva srsti nakreslené hlavy, dokud není fotka (jinak bílá)
    fur: '#f3ead6',
    says: `Já jsem Polly, podle místa Poljana ve Slovinsku, kde jsme si na cestě poprvé protáhli tlapky. Jsem kočka a je mi taky ${age}. Velík je můj bratr. Ale nenechte se zmást, já jsem ta chytřejší. Kam jdou lidi, tam jdu já, ale radši svět pozoruji z bezpečné vzdálenosti nebo z okna. Lidi se mnou začali trénovat i různé triky a to mě moc baví. Jsem sice malá, ale statečná – ani psi si na mě nedovolí.`,
  },
];

// „Velík a Polly“: jména koťat tak, jak se řeknou ve větě (do nadpisů a textů); za „a“ je pevná
// mezera, aby jednopísmenná spojka nezůstala na konci řádku
export const catNames = ((names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} a\u00a0${names.at(-1)}` : names[0]))(cats.map((c) => c.name));

// Zastávky na cestě. Novou zastávku přidáte jedním objektem na správné místo,
// trasa s kličkami se překreslí sama.
// km = přibližná vzdálenost od Velebitu.
// doodle = místo na mapě před zastávkou: farm, city, forest, hills, lake, field, mountains (všechny
// druhy míst jsou v SCENERY v src/lib/art/scenery.js). Bez něj jsou kolem zastávky jen pole a lesy.
// via = státy, kterými se cestou k zastávce projíždí (kvůli hranicím na mapě).
// detour = místo, kam jsme cestou odbočili (oblouk na mapě): { label, icon: 'lookout' | 'rest' }.
// Bez něj jede trasa jen v mírném oblouku.
/** @type {Stop[]} */
export const stops = [
  {
    id: 'velebit',
    place: 'Velebit',
    country: 'Chorvatsko',
    km: 0,
    title: 'Les, zima a cizí dveře',
    story: [
      'Kde jsme se narodili, nevíme. Pan domácí říkal, že nás ve Velebitu nejspíš někdo vyhodil. Lidi to prý dělají.',
      'Noci byly studené a v břiše nám kručelo. Jednoho večera objevil Velík jediné dveře široko daleko. Byla to chata, kde byla na dovolené jedna rodina z Prahy. Polly přišla hned za ním. Dali nám jídlo a pocit domova, tak jsme zůstali.',
      'Pan domácí tam nebydlí a oni byli poslední hosti sezóny. Kdyby odjeli bez nás, nezůstal by tam nikdo, kdo by nám dal najíst. Tak jsme nastoupili do auta.',
    ],
    photo: '/photos/kotata-u-dveri.jpg',
    photoHint: 'Koťata u dveří chalupy',
  },
  {
    id: 'gospic',
    place: 'Gospić',
    country: 'Chorvatsko',
    km: 40,
    title: 'Stetoskop je studený',
    story: [
      'Než jsme vyrazili na dlouhou cestu, zastavili jsme v Gospići, kousek pod Velebitem, u veterináře. Prohlédl nás ze všech stran a dal nám lék proti parazitům. Byli jsme stateční. Skoro.',
      'Taky nám tady koupili přepravku, abychom v autě jeli v bezpečí.',
    ],
    photo: '/photos/kotata-v-aute.jpg',
    photoHint: 'Koťata v přepravce v kufru',
    doodle: 'field',
  },
  {
    id: 'poljana',
    place: 'Poljana',
    country: 'Slovinsko',
    km: 330,
    title: 'Pár dní se psy',
    story: [
      'Ve Slovinsku, kousek od Poljany, jsme zůstali pár dní, i se psy našich záchranců. Ještě jsme se neznali, takže došlo i na pár malých šarvátek. My jsme ale nezalezli. Pořád jsme se motali kolem a už se nebojíme ani trochu.',
      'A hlavně jsme byli pořád u našich lidí, ať se pohnuli kamkoli.',
      'Jenže jednomu z našich lidí se tu začala zhoršovat alergie. Bohužel alergie na nás.',
      'Podle tohohle místa Polly později dostala své jméno.',
    ],
    photo: '/photos/polly-se-psy.jpg',
    photoHint: 'Polly a za ní pes našich záchranců',
    doodle: 'farm',
  },
  // Příklad další zastávky – stačí odkomentovat a upravit:
  // {
  //   id: 'veterinar',
  //   place: 'Veterinář',
  //   country: 'Česko',
  //   km: 800,
  //   title: 'Stetoskop je studený',
  //   story: ['Prohlídka a odčervení. Byli jsme stateční. Skoro.'],
  //   photo: null,
  //   photoHint: 'koťata u veterináře',
  //   doodle: 'forest',
  // },
  {
    id: 'praha',
    place: 'Praha',
    country: 'Česko',
    km: 810,
    title: 'Konečná? Ne tak úplně',
    story: [
      'Po dlouhé cestě jsme dojeli do Prahy. Teplo, plné misky, měkká deka. Skoro jako v pohádce.',
      'Jenže tahle pohádka má háček. Vlastně dva háčky a jedno kýchnutí.',
    ],
    photo: '/photos/kotata-na-dece.jpg',
    photoHint: 'Koťata v Praze na dece',
    doodle: 'city',
    via: ['Rakousko'],
    detour: { label: 'odpočívadlo', icon: 'rest' },
  },
];

// Fotogalerie (fotky na šňůře). orientation: 'portrait' | 'landscape' | 'square'.
// Fotku dejte do photos/ a nastavte photo: '/photos/nazev.jpg'.
/** @type {GalleryPhoto[]} */
export const gallery = [
  { photo: '/photos/kotata-na-terase.jpg', orientation: 'portrait', caption: 'Na terase pod Velebitem', hint: 'koťata u apartmánu' },
  { photo: '/photos/velik-za-oknem.jpg', orientation: 'portrait', caption: 'Velík: Tady mě našli', hint: 'Velík' },
  { photo: '/photos/polly-za-oknem.jpg', orientation: 'portrait', caption: 'Polly: A tady mě', hint: 'Polly' },
  { photo: '/photos/prvni-cesta-autem.jpg', orientation: 'portrait', caption: 'První cesta autem', hint: 'koťata v autě' },
  { photo: '/photos/spolu-na-polstari.jpg', orientation: 'portrait', caption: 'Spolu na polštáři', hint: 'koťata spí' },
  { photo: '/photos/vecer-spolu.jpg', orientation: 'portrait', caption: 'Večer spolu', hint: 'oba spolu' },
  { photo: '/photos/kotata-u-veterinare.jpg', orientation: 'portrait', caption: 'U veterináře v Praze', hint: 'koťata v přepravce u veterináře' },
  { photo: '/photos/velik-s-limcem.jpg', orientation: 'portrait', caption: 'Astronaut po kastraci', hint: 'Velík s ochranným límcem v náručí' },
  { photo: '/photos/velik-v-kresle.jpg', orientation: 'portrait', caption: 'Velík jako preclík', hint: 'Velík stočený do klubíčka v oranžovém křesle' },
  { photo: '/photos/kotata-u-okna.jpg', orientation: 'portrait', caption: 'Koukáme z okna', hint: 'koťata na parapetu u okna' },
  { photo: '/photos/kotata-v-kresle.jpg', orientation: 'landscape', caption: 'Křeslo pro dva', hint: 'koťata stočená v křesle' },
];

// Návštěvy u veterináře, v pořadí, jak proběhly.
/** @type {{ verdict: string, paid: string, visits: VetVisit[] }} */
export const vet = {
  verdict: 'Vypadají moc zdravě.',
  // řádek pod hodnocením, u razítka ZAPLACENO
  paid: 'Všechno u veterinářů už je zaplacené: prohlídky, odčervení, odblešení a vyčištění uší. Uhradili to naši lidi, nic za to nechtějí.',
  visits: [
    {
      place: 'Chorvatsko',
      title: 'První odčervení',
      done: ['Odčervení'],
      who: 'Veterina v Chorvatsku',
      // posudek v původním jazyce
      quote: { text: 'Zdravi su kao riba.', lang: 'hr' },
    },
    {
      place: 'Praha',
      title: 'Kompletní prohlídka',
      done: ['Celková prohlídka', 'Odblešení', 'Vyčištění uší', 'Kastrace (Velík)'],
      who: 'Veterina v Praze',
    },
  ],
};
