// Home page sample seven-day routes ("Two ways to follow the Gulf").

import { gallery35, sarasotaBayfront } from "../assets/images";

export const ITINERARIES = [
  {
    id: "southbound-itinerary",
    title: "Southbound",
    image: gallery35,
    alt: "Superstar at anchor on the Gulf Coast",
    summary: "Sarasota, island stops and the coast to Cape Coral.",
    days: [
      { title: "Sarasota to Boca Grande", text: "Step aboard and begin your coastal escape." },
      { title: "Port Charlotte", text: "Explore the area or settle into time aboard." },
      { title: "Captiva", text: "Make room for an island day." },
      { title: "Captiva & Cape Coral", text: "Choose more island time or a waterfront stop." },
      { title: "Back toward Boca Grande", text: "Begin the return along the coast at your own pace." },
      { title: "Coastal cruising toward Sarasota", text: "Leave time for a favorite stop and a final evening aboard." },
      { title: "Sarasota", text: "Enjoy a last morning before departure." },
    ],
    extension: {
      lead: "Want to go farther south?",
      text: "Ask about a route that includes Naples and Marco Island.",
    },
    ctaLabel: "Plan a southbound charter",
  },
  {
    id: "northbound-itinerary",
    title: "Northbound",
    image: sarasotaBayfront,
    alt: "Sarasota waterfront, the starting point for a northbound Gulf Coast charter",
    summary: "Sarasota, Longboat Key and the Tampa Bay coast.",
    days: [
      { title: "Sarasota to Longboat Key", text: "Ease into the week with coastal cruising." },
      { title: "St. Pete · the Vinoy", text: "Plan a waterfront stop in St. Petersburg." },
      { title: "More time in St. Pete", text: "Explore ashore or enjoy the yacht as your retreat." },
      { title: "Tampa", text: "Shape a day around the bay and waterfront." },
      { title: "Clearwater", text: "Continue north for another coastal perspective." },
      { title: "Return toward Longboat Key", text: "Enjoy your final full day on the water." },
      { title: "Sarasota", text: "Return for departure after a week along the Gulf." },
    ],
    extension: {
      lead: "Beyond the local coast.",
      text: "Discuss Destin or Sandestin as a longer-range option with a separately planned schedule.",
    },
    ctaLabel: "Plan a northbound charter",
  },
];
