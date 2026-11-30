// Site-wide constants: brand, contact details, navigation and booking links.

import { heroFilm } from "../assets/video";

export const SITE = {
  name: "Superstar",
  brand: "KOKOMO YACHTS",
  tagline: "Your week. Your yacht. Your Gulf Coast.",
  // Canonical production origin (superstar-yacht.com redirects here).
  url: "https://www.superstar-yacht.com",
  location: "Sarasota, Florida",
  phone: { label: "(941) 304-5789", href: "tel:+19413045789" },
  email: { label: "info@kokomocharters.com", href: "mailto:info@kokomocharters.com" },
  agency: { name: "IUS Digital Solutions", url: "https://iusdigitalsolutions.com" },
};

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Full Day Experience", to: "/full-day-experience" },
  { label: "Gallery", to: "/gallery" },
  { label: "Pricing", to: "/pricing" },
];

// FareHarbor booking links. Any <a> pointing at these opens the FareHarbor
// lightframe popup (see src/lib/fareharbor.js); no extra markup is needed.
const FAREHARBOR_ITEMS = "https://fareharbor.com/embeds/book/kokomocharters/items";
const bookingUrl = (itemId) =>
  `${FAREHARBOR_ITEMS}/${itemId}/?full-items=yes&back=https://www.kokomocharters.com/&flow=1520892&g4=yes`;

export const BOOKING = {
  halfDay: bookingUrl(685237), // 4 hours
  day: bookingUrl(684564), // 6 hours
  fullDay: bookingUrl(683982), // 8 hours
};

export const GUEST_LIMITS = { day: 12, overnight: 8 };

// Home hero background film (muted loop): { desktop: 1080p mp4, mobile: 720p mp4 }.
// Files live in src/assets/video; external URLs (e.g. S3/CloudFront) also work.
// Set to `null` to show the hero photo only.
export const HERO_VIDEO = heroFilm;

export const RATE_DISCLAIMER =
  "Prices shown are starting rates and do not include taxes, surcharges, or gratuity.";
