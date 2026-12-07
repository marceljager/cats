Tools that make files for the repo by hand, when their source changes (unlike scripts/, the
node steps every build runs, and vite/, the Vite plugins vite.config.js loads). Each says at
its top what it writes.

  npm run og      public/og.png, the picture a shared link shows (drawn in headless Google Chrome;
                  CHROME points at another Chrome than the one in /Applications)
  npm run poster  posters/plakat.pdf (A4 poster with a QR code) and posters/instagram-story.png,
                  git-ignored; needs SITE_URL and SITE_INSTAGRAM
  npm run icons   public/favicon.svg, from the cats' head photos, and public/apple-touch-icon.png from it
