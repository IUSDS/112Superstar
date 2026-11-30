// Route table: the single list of pages, shared by the client router, the
// layout (SEO) and the build-time prerender.
//
// Each page is its own code-split chunk, so a visitor only downloads the
// JavaScript (and data, e.g. the gallery's photo list) for the page in view.
// `source` must be the page's file path: the prerender uses it to preload
// that chunk in the page's HTML.

import { lazy } from "react";
import { PAGE_META } from "./seo/pages";

function page(source, load) {
  return { source, load, Component: lazy(load) };
}

export const ROUTES = [
  {
    path: "/",
    ...page("src/pages/home/HomePage.jsx", () => import("./pages/home/HomePage")),
    meta: PAGE_META.home,
  },
  {
    path: "/full-day-experience",
    ...page("src/pages/full-day/FullDayPage.jsx", () => import("./pages/full-day/FullDayPage")),
    meta: PAGE_META.fullDay,
  },
  {
    path: "/gallery",
    ...page("src/pages/gallery/GalleryPage.jsx", () => import("./pages/gallery/GalleryPage")),
    meta: PAGE_META.gallery,
  },
  {
    path: "/pricing",
    ...page("src/pages/pricing/PricingPage.jsx", () => import("./pages/pricing/PricingPage")),
    meta: PAGE_META.pricing,
  },
];

export const NOT_FOUND_ROUTE = {
  path: null,
  ...page("src/pages/not-found/NotFoundPage.jsx", () => import("./pages/not-found/NotFoundPage")),
  meta: PAGE_META.notFound,
};

export function matchRoute(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return ROUTES.find((route) => route.path === path) ?? NOT_FOUND_ROUTE;
}
