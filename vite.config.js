import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { imagetools } from "vite-imagetools";

/**
 * Responsive image presets.
 *
 * Import any image with a preset query to receive WebP `srcset` variants
 * generated at build time, capped at the source image's own width:
 *
 *   import photo from "./photo.webp?responsive"; // cards, grids, sliders
 *   import cover from "./cover.webp?hero";       // full-bleed banners (640–1920w)
 *
 * The import resolves to `{ sources: { webp }, img: { src, w, h } }`,
 * which the <Img> component turns into src/srcset/width/height.
 */
const IMAGE_PRESETS = {
  responsive: [480, 800, 1200, 1600],
  hero: [640, 960, 1280, 1600, 1920],
};
const IMAGE_QUALITY = "72";

function responsiveDirectives(url, metadata) {
  const preset = Object.keys(IMAGE_PRESETS).find((name) => url.searchParams.has(name));
  if (!preset) return new URLSearchParams();

  return Promise.resolve(metadata()).then(({ width }) => {
    const widths = IMAGE_PRESETS[preset];
    const capped = widths.filter((w) => w < width);
    capped.push(Math.min(width, widths[widths.length - 1]));

    return new URLSearchParams({
      w: [...new Set(capped)].join(";"),
      format: "webp",
      quality: IMAGE_QUALITY,
      as: "picture",
    });
  });
}

/**
 * Makes `vite preview` serve the prerendered pages the way Vercel does
 * (see vercel.json): /pricing → dist/pricing/index.html, and unknown paths
 * → dist/404.html with a 404 status, instead of the SPA index.html fallback.
 */
function prerenderedPagesPreview() {
  return {
    name: "prerendered-pages-preview",
    configurePreviewServer(server) {
      const outDir = path.resolve(server.config.root, server.config.build.outDir);
      const notFoundPage = path.join(outDir, "404.html");

      server.middlewares.use((req, res, next) => {
        const { pathname, search } = new URL(req.url, "http://localhost");
        const route = pathname.replace(/\/+$/, "");
        if (!route || path.extname(route)) return next();

        if (fs.existsSync(path.join(outDir, route, "index.html"))) {
          req.url = `${route}/index.html${search}`;
          return next();
        }
        if (fs.existsSync(notFoundPage)) {
          res.statusCode = 404;
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          return res.end(fs.readFileSync(notFoundPage));
        }
        return next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), imagetools({ defaultDirectives: responsiveDirectives }), prerenderedPagesPreview()],
  define: {
    // Baked in at build time so the server-rendered and hydrated footer match.
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  build: {
    // Images are emitted as hashed WebP files; never inline them into JS.
    assetsInlineLimit: 0,
    // One small stylesheet for the whole site (inlined into every prerendered
    // page), even though each page's JavaScript is a separate chunk.
    cssCodeSplit: false,
    // Lets scripts/prerender.mjs find each page's chunk to preload it.
    manifest: true,
  },
});
