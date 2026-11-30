// Pricing page: charter options, optional extras and booking notes.
// Prices here also feed the structured data in src/seo/pages.js.

import { BOOKING, SITE } from "../config/site";
import { detailedPricing1, detailedPricing2, detailedPricing3, detailedPricing4 } from "../assets/images";

const SHORT_CHARTER_EXTRAS = "Up to 12 guests. The same extras can be added for a fee.";

export const CHARTERS = [
  {
    id: "half-day",
    duration: "4 HOURS",
    title: "Half Day Charter",
    price: 5995,
    image: detailedPricing1,
    description:
      "Step aboard for a short yet indulgent escape. Cruise along pristine waters, anchor at a scenic location and enjoy a relaxed, elevated yachting experience.",
    extrasNote: SHORT_CHARTER_EXTRAS,
    features: [
      "Professional captain and crew",
      "Scenic Gulf cruise",
      "Swim and lounge time",
      "Premium onboard amenities",
    ],
    cta: { label: "Book now", href: BOOKING.halfDay },
  },
  {
    id: "day",
    duration: "6 HOURS",
    title: "Day Charter",
    price: 7995,
    image: detailedPricing2,
    description:
      "More time to truly unwind. Enjoy extended cruising, longer anchorage and the flexibility to explore, dine and relax at your own pace.",
    extrasNote: SHORT_CHARTER_EXTRAS,
    features: [
      "Extended cruise and anchoring",
      "Ideal setup for onboard dining",
      "Water access and relaxation zones",
      "Full-service crew experience",
    ],
    cta: { label: "Book now", href: BOOKING.day },
  },
  {
    id: "full-day",
    duration: "8 HOURS",
    title: "Full Day Charter",
    price: 9995,
    image: detailedPricing3,
    description:
      "The complete Superstar day experience. From morning cruising to sunset on the horizon, a full day is made to feel like a reset.",
    features: [
      "Up to 12 guests maximum",
      "Eight hours aboard",
      "Indoor and outdoor gathering spaces",
      "Private chef and other extras available for a fee",
    ],
    caveat: "Base charter price excludes private chef service.",
    cta: { label: "Book now", href: BOOKING.fullDay },
  },
  {
    id: "multi-day",
    duration: "2–7 DAYS",
    title: "Multi-Day Experience",
    price: 9995,
    unit: "per day",
    image: detailedPricing4,
    description:
      "Step into a world where time slows down. Explore hidden islands, waterfront destinations and private beaches aboard a floating retreat.",
    features: [
      "Up to 8 overnight guests maximum",
      "Overnight accommodations",
      "Personalized itinerary",
      "Private chef and other extras available for a fee",
    ],
    caveat: "Private chef is an optional extra. Request a quote for your dates and number of nights.",
    cta: { label: "Request your charter quote", href: SITE.phone.href },
  },
];

export const formatPrice = (amount) => `$${amount.toLocaleString("en-US")}`;

export const EXTRAS = [
  {
    eyebrow: "YOUR MENU, YOUR WAY",
    title: "Private chef",
    text: "Plan your menu directly with the chef. Available on any charter, including four-hour trips.",
  },
  {
    eyebrow: "CELEBRATE ABOARD",
    title: "Party package",
    text: "The party package includes two jet skis. Ask the team for package pricing.",
  },
  {
    eyebrow: "MORE TIME ON THE WATER",
    title: "One or two jet skis",
    text: "Choose one or two jet skis as an extra-cost option for your charter.",
  },
  {
    eyebrow: "CAPTURE THE EXPERIENCE",
    title: "Professional photography",
    text: "Add a professional photographer to capture your day or extended escape.",
  },
];

export const PRICING_NOTES = [
  "Rates may vary based on season and availability.",
  "Custom itineraries are available upon request.",
  "15–20% gratuity is not included in listed rates.",
  "Day charters: 12 guests maximum. Overnight trips: 8 guests maximum.",
  "Private chef is not included in the base charter price.",
  "4- and 6-hour charters can add the same extras for an additional fee.",
  "Confirm the final price, package inclusions and preferred dates with the charter team.",
];
