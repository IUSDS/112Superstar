// Home page "Follow the coast" selector: two cruising directions from Sarasota.

import {
  bocaGrande,
  capeCoral,
  captiva,
  clearwater,
  destin,
  longboatKey,
  marcoIsland,
  naples,
  portCharlotte,
  tampa,
  vinoy,
} from "../assets/images";

export const COAST_ROUTES = [
  {
    id: "southbound",
    label: "01 / SOUTHBOUND",
    tagline: "Island days. A slower pace.",
    places: [
      { name: "Boca Grande", text: "Island charm & quiet shores", image: bocaGrande },
      { name: "Port Charlotte", text: "A pause along Charlotte Harbor", image: portCharlotte },
      { name: "Captiva", text: "Beach days & island time", image: captiva },
      { name: "Cape Coral", text: "Waterfront living & coastal cruising", image: capeCoral },
      { name: "Naples", text: "Coastal dining & golden sunsets", image: naples },
      { name: "Marco Island", text: "Open water & island horizons", image: marcoIsland },
    ],
    summary:
      "Explore a week of Gulf Coast islands, with Naples and Marco Island as possibilities for a tailored journey farther south.",
    itineraryId: "southbound-itinerary",
    linkLabel: "See the southbound 7-day idea",
  },
  {
    id: "northbound",
    label: "02 / NORTHBOUND",
    tagline: "Waterfront cities. Open horizons.",
    places: [
      { name: "Longboat Key", text: "An easy start along the coast", image: longboatKey },
      { name: "St. Pete · the Vinoy", text: "A waterfront city escape", image: vinoy },
      { name: "Tampa", text: "City views from the water", image: tampa },
      { name: "Clearwater", text: "White sands & Gulf sunsets", image: clearwater },
      {
        name: "Destin or Sandestin",
        text: "Farther afield · a longer-range escape",
        image: destin,
        alt: "Destin harbor and marina",
      },
    ],
    summary:
      "Explore a week along the nearby coast. Destin or Sandestin is a longer-range option planned separately around your schedule.",
    itineraryId: "northbound-itinerary",
    linkLabel: "See the northbound 7-day idea",
  },
];
