// Per-page <title>, meta description, canonical path and social share image.
// Structured data lives in ./schemas.js (build-time only).
//
// `og` = share image for Facebook, LinkedIn, iMessage, WhatsApp, X…:
//   source → photo it is cropped from (1200×630 JPEG generated at build time
//            by scripts/prerender.mjs into /og/<file>)
//   alt    → description of the image

const HOME_OG = {
  file: "superstar-yacht.jpg",
  source: "src/assets/images/exterior-7.webp",
  alt: "Guests relaxing on the bow of Superstar, a 112-foot yacht, at anchor on Florida’s Gulf Coast",
};

export const PAGE_META = {
  home: {
    path: "/",
    title: "Superstar | Your Week. Your Yacht. Your Gulf Coast.",
    description:
      "A private seven-day yacht experience on Florida’s Gulf Coast. Explore life aboard Superstar, destinations and a charter built around you.",
    og: HOME_OG,
  },
  fullDay: {
    path: "/full-day-experience",
    title: "Full Day Experience | Superstar",
    description:
      "Explore an eight-hour Superstar charter from $9,995 for up to 12 guests. Add a private chef, jet skis, a party package or photography for an additional fee.",
    og: {
      file: "full-day-experience.jpg",
      source: "src/assets/images/hero3.webp",
      alt: "Turquoise water and white sand on Florida’s Gulf Coast",
    },
  },
  gallery: {
    path: "/gallery",
    title: "Yacht Gallery | Superstar",
    description:
      "Explore Superstar yacht photos: exterior, interiors, dining and water toys. Discover your private Gulf Coast escape.",
    og: {
      file: "gallery.jpg",
      source: "src/assets/images/gallery/exterior/exterior-001.webp",
      alt: "Aerial view of Superstar at anchor with the floating dock and jet skis",
    },
  },
  pricing: {
    path: "/pricing",
    title: "Charter Pricing | Superstar",
    description:
      "Explore Superstar half-day, six-hour, full-day and multi-day charters, pricing and optional experiences.",
    og: {
      file: "pricing.jpg",
      source: "src/assets/images/gallery35.webp",
      alt: "Guests relaxing on the foredeck of Superstar anchored near shore",
    },
  },
  notFound: {
    path: null,
    title: "Page not found | Superstar",
    description: "The page you’re looking for doesn’t exist or has moved.",
    noIndex: true,
    og: HOME_OG,
  },
};
