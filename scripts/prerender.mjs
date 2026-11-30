// Static site generation step (runs after `vite build` + the SSR build).
//
// Renders every route to HTML and writes it into dist/ using the client
// build's index.html as the template, so each page ships fully-formed markup
// (fast LCP, crawlable content) and React hydrates it in the browser.
//
// - The site's single stylesheet is small, so it is inlined into each page:
//   this removes the only render-blocking request on first load.
// - The hero (LCP) image is preloaded at high priority, ahead of scripts,
//   with the same srcset/sizes (and mobile/desktop art direction) as the page.
// - Each page's own JavaScript chunk is preloaded (<link rel=modulepreload>)
//   so it downloads in parallel with the main bundle.
// - Also writes the social share images (/og/*.jpg), sitemap.xml and robots.txt.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const INLINE_CSS_LIMIT = 60 * 1024;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const manifestFile = path.join(distDir, ".vite", "manifest.json");

let template = await fs.readFile(path.join(distDir, "index.html"), "utf8");
if (!template.includes("<!--app-html-->") || !template.includes("<!--app-head-->")) {
  throw new Error("dist/index.html is missing the <!--app-head--> / <!--app-html--> placeholders.");
}

// Inline <link rel="stylesheet" href="/assets/*.css"> when small enough.
const stylesheet = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/);
if (stylesheet) {
  const css = await fs.readFile(path.join(distDir, stylesheet[1]), "utf8");
  if (css.length <= INLINE_CSS_LIMIT) {
    template = template.replace(stylesheet[0], () => `<style>${css}</style>`);
    console.log(`  inlined ${stylesheet[1]} (${(css.length / 1024).toFixed(1)} kB)`);
  }
}

// Chunk files a page needs beyond the entry bundle (its own chunk + shared imports).
const manifest = JSON.parse(await fs.readFile(manifestFile, "utf8"));
function chunkFiles(source, seen = new Set()) {
  const entry = manifest[source];
  if (!entry) throw new Error(`No build chunk for ${source}; check \`source\` in src/routes.js.`);
  if (entry.isEntry || seen.has(source)) return [];
  seen.add(source);
  return [entry.file, ...(entry.imports ?? []).flatMap((dep) => chunkFiles(dep, seen))];
}

// <link rel=preload> tags for the page's hero image (class "hero-photo"),
// including the mobile <source> of an art-directed <picture>.
function heroImagePreloads(html) {
  const img = html.match(/<img[^>]*class="hero-photo[^"]*"[^>]*>/i);
  if (!img) return [];
  const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"))?.[1];
  const link = (tag, media) => {
    const srcset = attr(tag, "srcset");
    const parts = [`rel="preload"`, `as="image"`, `fetchpriority="high"`];
    if (media) parts.push(`media="${media}"`);
    if (srcset) parts.push(`imagesrcset="${srcset}"`, `imagesizes="${attr(tag, "sizes") ?? "100vw"}"`);
    else parts.push(`href="${attr(tag, "src")}"`);
    return `<link ${parts.join(" ")}>`;
  };

  const picture = html.slice(0, img.index).lastIndexOf("<picture>");
  const source = picture !== -1 ? html.slice(picture, img.index).match(/<source[^>]*>/i)?.[0] : null;
  const mobileMedia = source && attr(source, "media");
  if (!mobileMedia) return [link(img[0])];

  const breakpoint = Number(mobileMedia.match(/max-width:\s*(\d+)px/)?.[1]);
  return [link(source, mobileMedia), link(img[0], `(min-width: ${breakpoint + 1}px)`)];
}

const { render, PRERENDER_PAGES, OG_IMAGES, OG_IMAGE, SITEMAP, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

// Social share images: 1200×630 JPEG crops of each page's photo.
await fs.mkdir(path.join(distDir, OG_IMAGE.dir), { recursive: true });
for (const og of OG_IMAGES) {
  const info = await sharp(path.join(root, og.source))
    .rotate()
    .resize(OG_IMAGE.width, OG_IMAGE.height, { fit: "cover", position: "centre" })
    .jpeg({ quality: 82, progressive: true, mozjpeg: true })
    .toFile(path.join(distDir, OG_IMAGE.dir, og.file));
  console.log(`  share image /${OG_IMAGE.dir}/${og.file} (${(info.size / 1024).toFixed(0)} kB)`);
}

// sitemap.xml (with gallery photos for image search) and robots.txt.
const today = new Date().toISOString().slice(0, 10);
const escapeXml = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const sitemap = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`,
  ...SITEMAP.map(({ loc, images }) =>
    [
      `  <url>`,
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      ...images.map((image) => `    <image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`),
      `  </url>`,
    ].join("\n")
  ),
  `</urlset>`,
].join("\n");
await fs.writeFile(path.join(distDir, "sitemap.xml"), `${sitemap}\n`);
await fs.writeFile(path.join(distDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`  sitemap.xml (${SITEMAP.length} pages) + robots.txt`);

for (const page of PRERENDER_PAGES) {
  const { html, head, source } = await render(page.url);
  const preloads = [
    ...heroImagePreloads(html),
    ...[...new Set(chunkFiles(source))].map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`),
  ].join("\n    ");
  const document = template
    .replace("<!--app-head-->", () => `${head}\n    ${preloads}`)
    .replace("<!--app-html-->", () => html);
  const outFile = path.join(distDir, page.file);
  await fs.mkdir(path.dirname(outFile), { recursive: true });
  await fs.writeFile(outFile, document);
  console.log(`  prerendered ${page.url.padEnd(22)} → dist/${page.file} (${(document.length / 1024).toFixed(1)} kB)`);
}

// Build-only artifacts: not deployed.
await fs.rm(path.join(distDir, ".vite"), { recursive: true, force: true });
await fs.rm(ssrDir, { recursive: true, force: true });
