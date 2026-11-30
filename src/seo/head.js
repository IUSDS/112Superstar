// Per-page <head> tags. One description of the tags feeds both the build-time
// prerender (renderHead → HTML string) and client-side navigation
// (applyHead → DOM updates), so the two can never drift apart.

import { SITE } from "../config/site";

export function canonicalUrl(path) {
  return path ? `${SITE.url}${path}` : null;
}

/** Share images are 1200×630 JPEGs served from /og/ (generated at build). */
export const OG_IMAGE = { width: 1200, height: 630, type: "image/jpeg", dir: "og" };

export function ogImageUrl(og) {
  return `${SITE.url}/${OG_IMAGE.dir}/${og.file}`;
}

function describeTags(meta) {
  const url = canonicalUrl(meta.path);
  const tags = [
    { tag: "meta", key: "name", attrs: { name: "description", content: meta.description } },
    { tag: "meta", key: "name", attrs: { name: "robots", content: meta.noIndex ? "noindex, follow" : "index, follow" } },
    { tag: "meta", key: "property", attrs: { property: "og:title", content: meta.title } },
    { tag: "meta", key: "property", attrs: { property: "og:description", content: meta.description } },
    { tag: "meta", key: "name", attrs: { name: "twitter:title", content: meta.title } },
    { tag: "meta", key: "name", attrs: { name: "twitter:description", content: meta.description } },
  ];
  if (url) {
    tags.push(
      { tag: "link", key: "rel", attrs: { rel: "canonical", href: url } },
      { tag: "meta", key: "property", attrs: { property: "og:url", content: url } }
    );
  }
  if (meta.og) {
    const image = ogImageUrl(meta.og);
    tags.push(
      { tag: "meta", key: "property", attrs: { property: "og:image", content: image } },
      { tag: "meta", key: "property", attrs: { property: "og:image:secure_url", content: image } },
      { tag: "meta", key: "property", attrs: { property: "og:image:type", content: OG_IMAGE.type } },
      { tag: "meta", key: "property", attrs: { property: "og:image:width", content: String(OG_IMAGE.width) } },
      { tag: "meta", key: "property", attrs: { property: "og:image:height", content: String(OG_IMAGE.height) } },
      { tag: "meta", key: "property", attrs: { property: "og:image:alt", content: meta.og.alt } },
      { tag: "meta", key: "name", attrs: { name: "twitter:image", content: image } },
      { tag: "meta", key: "name", attrs: { name: "twitter:image:alt", content: meta.og.alt } }
    );
  }
  return tags;
}

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// Safe to inline inside <script>: no "</script>" breakout.
const serializeJsonLd = (data) => JSON.stringify(data).replace(/</g, "\\u003c");

/** Head markup for a prerendered page. */
export function renderHead(meta) {
  const lines = [`<title>${escapeHtml(meta.title)}</title>`];
  for (const { tag, attrs } of describeTags(meta)) {
    const attributes = Object.entries(attrs)
      .map(([name, value]) => `${name}="${escapeHtml(value)}"`)
      .join(" ");
    lines.push(`<${tag} ${attributes} />`);
  }
  if (meta.jsonLd) {
    lines.push(`<script type="application/ld+json" data-page-schema>${serializeJsonLd(meta.jsonLd)}</script>`);
  }
  return lines.join("\n    ");
}

/**
 * Brings document.head in line with `meta` in the browser.
 *
 * JSON-LD is prerender-only: on the first page load the prerendered schema
 * is kept as-is; after a client-side navigation the previous page's schema
 * is removed so it never describes the wrong page.
 */
export function applyHead(meta, { isNavigation = false } = {}) {
  const { head } = document;
  document.title = meta.title;

  for (const { tag, key, attrs } of describeTags(meta)) {
    let element = head.querySelector(`${tag}[${key}="${attrs[key]}"]`);
    if (!element) {
      element = document.createElement(tag);
      head.appendChild(element);
    }
    for (const [name, value] of Object.entries(attrs)) element.setAttribute(name, value);
  }

  if (!meta.path) {
    head.querySelectorAll('link[rel="canonical"], meta[property="og:url"]').forEach((node) => node.remove());
  }

  if (isNavigation) head.querySelector("script[data-page-schema]")?.remove();
}
