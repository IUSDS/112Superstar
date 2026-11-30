// Server entry used only at build time by scripts/prerender.mjs.

import { StrictMode } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { SITE } from "./config/site";
import { galleryPhotos } from "./data/gallery";
import { matchRoute, ROUTES } from "./routes";
import { canonicalUrl, OG_IMAGE, renderHead } from "./seo/head";
import { PAGE_META } from "./seo/pages";
import { PAGE_SCHEMAS } from "./seo/schemas";

export { OG_IMAGE };

/** Share images to generate: unique `og` entries across all pages. */
export const OG_IMAGES = [
  ...new Map(
    Object.values(PAGE_META)
      .filter((meta) => meta.og)
      .map((meta) => [meta.og.file, meta.og])
  ).values(),
];

/** sitemap.xml entries: canonical URL + images on the page (gallery photos). */
export const SITEMAP = ROUTES.filter((route) => !route.meta.noIndex).map((route) => ({
  loc: canonicalUrl(route.path),
  images:
    route.path === "/gallery"
      ? galleryPhotos("all").map((photo) => `${SITE.url}${photo.image.img.src}`)
      : [],
}));

export const SITE_URL = SITE.url;

/** Pages written to dist/ (path → output file). */
export const PRERENDER_PAGES = [
  ...ROUTES.map(({ path }) => ({
    url: path,
    file: path === "/" ? "index.html" : `${path.slice(1)}/index.html`,
  })),
  { url: "/404", file: "404.html" },
];

/**
 * Renders a route to static HTML. Waits for lazy page chunks to resolve, so
 * the output is the complete page. `source` is the page module, used by the
 * prerender to preload its chunk.
 */
export async function render(url) {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    // Static output: keep every Suspense boundary inline instead of letting
    // React stream large ones as hidden segments swapped in by script.
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER }
  );

  let html = "";
  for await (const chunk of prelude) html += chunk;

  const route = matchRoute(url);
  return {
    html,
    head: renderHead({ ...route.meta, jsonLd: PAGE_SCHEMAS[route.path] }),
    source: route.source,
  };
}
