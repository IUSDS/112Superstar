# 112' Superstar — Customer Website

React 19 + Vite 7 site for the Superstar yacht charter, prerendered to static
HTML at build time and hydrated in the browser.

Pages: **Home** (incl. the seven-day experience), **Full Day Experience**,
**Gallery**, **Pricing**, plus a 404 page.

## Scripts

| Command           | What it does                                                        |
| ----------------- | ------------------------------------------------------------------- |
| `npm run dev`     | Dev server with hot reload (client-rendered).                       |
| `npm run build`   | Client build → SSR build → prerender every route into `dist/`.      |
| `npm run preview` | Serves `dist/` the way Vercel does (per-route HTML, real 404s).     |
| `npm run lint`    | ESLint.                                                             |
| `npm run gallery:import` | Download + compress new gallery photos from Google Drive.    |

## Project structure

```
index.html                  HTML template (head defaults, font preload, Clarity)
vite.config.js              React, responsive-image presets, preview routing
vercel.json                 Route rewrites, /seven-day-experience redirect, cache headers
scripts/prerender.mjs       Renders each route to dist/**/index.html, inlines CSS
scripts/import-gallery.mjs  Imports + compresses gallery photos from Google Drive

src/
  main.jsx                  Browser entry: hydrate, install FareHarbor popups
  entry-server.jsx          Build-time render entry (used by prerender.mjs)
  App.jsx                   Layout + routes
  routes.js                 Route table (path, page, SEO meta, enquiry copy)

  config/site.js            Brand, contact details, nav links, FareHarbor booking URLs
  data/                     Page content as data (destinations, itineraries, gallery +
                            gallery-photos.json, charters/pricing, yacht slider, enquiry form)
  styles/                   Design system: tokens.css (theme), base.css, primitives.css
  lib/                      Non-UI helpers (FareHarbor loader, scroll reveal, route prefetch)
  seo/                      Page meta, JSON-LD schemas (build-time only), head tags

  components/
    layout/                 Layout, Navbar, Footer, ScrollManager
    sections/               Shared page sections: PageHero, GuestCapacity, IntroLine,
                            FeatureGrid, ClosingCta
    ui/                     Primitives: Img, Photo, Reveal, SectionHead, CtaLink,
                            Arrow, Modal, Lightbox
    inquiry/                Charter enquiry dialog (provider, dialog, open button)

  pages/
    home/                   HomePage + sections/ (mosaic, destinations, itineraries, …)
    full-day/               FullDayPage, PrivateChef
    gallery/                GalleryPage, PhotoGallery
    pricing/                PricingPage, CharterOptions, OptionalExtras, PricingNotes
    not-found/              NotFoundPage
```

Each component imports its own stylesheet (`Navbar.jsx` → `Navbar.css`). The
global design-system layer in `src/styles/` loads first, so component styles
can refine it. Colours and fonts live only in `src/styles/tokens.css`.

## Images

Photos live in `src/assets/images/` and are imported with a preset query; the
build turns each one into WebP variants with a proper `srcset`:

```js
import cover from "./cover.webp?hero";        // full-bleed: 640–1920w
import photo from "./photo.webp?responsive";  // cards/grids: 480–1600w
```

- Site photos are registered once in `src/assets/images/index.js`; swap a file
  (or its path there) and every component using it updates.
- Render with `<Img image={…} alt="…" sizes="…" />` or `<Photo …/>`. Use
  `priority` only for a page's hero (LCP) image.

## Gallery

The gallery is built from the client's Google Drive "Superstar" folder.

```
src/assets/images/gallery/
  exterior/                 → "Exterior" filter
  interiors/                → "Interiors" filter (no room)
    salon/ kitchen/ master-bedroom/ vip/ queen-guest-room/
    twin-king-guest-room/ half-bath/ pilothouse/   → room sub-filters
  dining/                   → "Dining" filter
  watertoys/                → "Water toys" filter
```

The folder a photo sits in decides its filter and sub-filter; the labels and
order are defined in `src/data/gallery.js`. Each photo has a row in
`src/data/gallery-photos.json` with its file, alt text and Drive file id.

**Adding photos:** share the file in Drive by link, add a row
(`file`, `alt`, `drive`) to `gallery-photos.json`, then run
`npm run gallery:import`. The script downloads it, auto-rotates it, caps it at
1600px, strips all metadata (including GPS) and saves a compressed WebP
master; the build then makes the 480–1600w variants visitors download.
To add a room, create its folder and add it to `subcategories` in
`src/data/gallery.js`.

The grid renders 12 photos at a time, and the gallery's data ships only in the
gallery page's own JavaScript chunk.

## Performance notes

- Every page is prerendered to static HTML and hydrated; each page's code is a
  separate chunk, preloaded in its HTML (`src/routes.js`, `scripts/prerender.mjs`).
- The hero image is preloaded at high priority; the stylesheet is inlined.
- FareHarbor loads on first interaction (see below).

## Calls to action

There are no forms on the site. Every "plan / discuss" CTA is a `<CallLink>`
(`src/components/ui/CallLink.jsx`) that dials `SITE.phone` from
`src/config/site.js`, with a phone icon in place of the arrow. The navbar
button shows the number itself.

## Home hero film

`HERO_VIDEO` in `src/config/site.js` sets the muted, looping background film
behind the home hero: `{ desktop: <1080p mp4>, mobile: <720p mp4> }`. It
currently points at the 18 s loop in `src/assets/video/` (6.2 MB / 2.9 MB),
which ships with the site and is cached long-term under `/assets/`. Set it to
`null` to show the photo only.

How it loads (`src/components/sections/HeroVideo.jsx`): the photo stays the
LCP image; the film is requested only after the page has loaded and the
browser is idle, fades in once it is playing, pauses while scrolled out of
view, has a Pause/Play toggle, and is skipped for reduced-motion, Save-Data
and 2G/3G visitors.

To swap the film, replace the two files in `src/assets/video/` (same names)
and redeploy. For larger films (over ~10 MB), host the MP4s on S3 behind
CloudFront instead (`Content-Type: video/mp4`,
`Cache-Control: public, max-age=31536000, immutable`) and put the URLs in
`HERO_VIDEO`.

Encode settings used (ffmpeg, H.264, no audio, fast start):
`-an -c:v libx264 -preset slow -crf 27 -maxrate 3000k -bufsize 6000k -g 48 -movflags +faststart`
at 1920×1080, and `-crf 28 -maxrate 1500k` at 1280×720.

## FareHarbor booking popups

Any link to `https://fareharbor.com/embeds/book/...` opens FareHarbor's
lightframe popup. Booking URLs are defined once in `src/config/site.js`
(`BOOKING`). The FareHarbor script is loaded on the visitor's first interaction
rather than with the page (keeps it out of PageSpeed); a booking click that
happens earlier is held until the script is ready, so the popup still opens.

## SEO

- Canonical origin: `SITE.url` in `src/config/site.js`
  (`https://www.superstar-yacht.com`; the bare domain redirects there).
- Titles, descriptions, canonical paths and social share images: `src/seo/pages.js`.
  Each page's share image (`og.source`) is cropped to a 1200×630 JPEG at build
  time and served from `/og/<file>`, with Open Graph and Twitter tags.
- `sitemap.xml` (including gallery photos) and `robots.txt` are generated by
  `scripts/prerender.mjs` from the route table.
- JSON-LD structured data: `src/seo/schemas.js` (prices come from
  `src/data/charters.js`). It is only injected into the prerendered HTML and
  never shipped in the JS bundle.
- Keyword lists carried over from the previous site: `src/seo/keywords.js`.

## Adding a page

1. Create `src/pages/<name>/<Name>Page.jsx` (start with `<PageHero compact …/>`).
2. Add its meta to `src/seo/pages.js` and a row to `ROUTES` in `src/routes.js`
   (`page("src/pages/<name>/<Name>Page.jsx", () => import(...))`).
3. Add a rewrite for the path in `vercel.json` and, if needed, a nav link in
   `src/config/site.js`.

## Design reference

`Superstar-Customer-Website/` holds the static HTML design the site was built
from. It is not part of the app (ignored by ESLint and not bundled).
