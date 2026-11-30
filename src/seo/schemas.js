// Structured data (JSON-LD) per page, keyed by route path.
//
// Only imported by the build-time prerender (src/entry-server.jsx), so none
// of this ships in the browser bundle. Prices come from src/data/charters.js
// so the markup always matches what the page shows.

import { SITE } from "../config/site";
import { CHARTERS } from "../data/charters";
import { galleryPhotos } from "../data/gallery";
import { FULL_DAY_KEYWORDS, HOME_KEYWORDS, PRICING_KEYWORDS } from "./keywords";

const ORGANIZATION_ID = `${SITE.url}/#organization`;

const organization = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Kokomo Yachts",
  url: `${SITE.url}/`,
  telephone: "+1-941-304-5789",
  email: SITE.email.label,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sarasota",
    addressRegion: "FL",
    addressCountry: "US",
  },
};

const areaServed = { "@type": "Place", name: "Florida Gulf Coast, United States" };

function charterOffer(charter) {
  const offer = {
    "@type": "Offer",
    name: `${charter.title} (${charter.duration.toLowerCase()})`,
    price: String(charter.price),
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: `${SITE.url}/pricing`,
  };
  if (charter.unit) {
    offer.priceSpecification = {
      "@type": "UnitPriceSpecification",
      price: String(charter.price),
      priceCurrency: "USD",
      unitText: charter.unit,
    };
  }
  return offer;
}

const charterCatalog = {
  "@type": "OfferCatalog",
  name: "112’ Superstar Charter Options",
  itemListElement: CHARTERS.map(charterOffer),
};

const fullDay = CHARTERS.find((charter) => charter.id === "full-day");

export const PAGE_SCHEMAS = {
  "/": {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "Service",
        "@id": `${SITE.url}/#service`,
        name: "112’ Superstar Private Yacht Charters",
        serviceType: "Private yacht charter",
        description:
          "Private day and multi-day charters aboard the 112-foot Superstar from Sarasota, with sample seven-day routes along Florida’s Gulf Coast.",
        provider: { "@id": ORGANIZATION_ID },
        areaServed,
        keywords: HOME_KEYWORDS,
        hasOfferCatalog: charterCatalog,
      },
    ],
  },

  "/full-day-experience": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE.url}/full-day-experience#webpage`,
        url: `${SITE.url}/full-day-experience`,
        name: "Full Day Experience | Superstar",
        keywords: FULL_DAY_KEYWORDS,
        mainEntity: { "@id": `${SITE.url}/full-day-experience#service` },
      },
      {
        "@type": "Service",
        "@id": `${SITE.url}/full-day-experience#service`,
        name: "Full Day Charter: 112’ Superstar",
        description:
          "An eight-hour private charter aboard the 112-foot Superstar for up to 12 guests. Private chef, jet skis, party package and photography available for an additional fee.",
        provider: organization,
        areaServed,
        offers: charterOffer(fullDay),
      },
    ],
  },

  "/gallery": {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${SITE.url}/gallery#webpage`,
    url: `${SITE.url}/gallery`,
    name: "112' Superstar Yacht Gallery",
    description:
      "Photo gallery of the 112' Superstar yacht: exteriors, interiors, dining and water toys on Florida's Gulf Coast.",
    image: galleryPhotos("all")
      .slice(0, 8)
      .map((photo) => ({
        "@type": "ImageObject",
        contentUrl: `${SITE.url}${photo.image.img.src}`,
        caption: photo.alt,
      })),
  },

  "/pricing": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE.url}/pricing#webpage`,
        url: `${SITE.url}/pricing`,
        name: "Charter Pricing | Superstar",
        keywords: PRICING_KEYWORDS,
        mainEntity: { "@id": `${SITE.url}/pricing#service` },
      },
      {
        "@type": "Service",
        "@id": `${SITE.url}/pricing#service`,
        name: "112’ Superstar Yacht Charter Pricing",
        description:
          "Starting rates for 4-hour, 6-hour, 8-hour and 2–7 day charters aboard the 112-foot Superstar. Taxes, surcharges and gratuity are not included.",
        provider: organization,
        areaServed,
        hasOfferCatalog: charterCatalog,
      },
    ],
  },
};
