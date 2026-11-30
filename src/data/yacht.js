// Home page "The yacht" slider and amenities.

import { flybridgeHotTub, flybridgeLounge, formalDining, salonLounge, yachtAtAnchor } from "../assets/images";

export const YACHT_PHOTOS = [
  {
    image: yachtAtAnchor,
    alt: "Aerial view of Superstar at anchor with the floating dock and jet skis",
    label: "At anchor. A world of your own.",
  },
  { image: formalDining, alt: "Formal dining room set beneath a large seascape painting", label: "A seat at your own table." },
  { image: salonLounge, alt: "Salon lounge with white sofas, blue pillows and marina views", label: "Room to come together." },
  { image: flybridgeLounge, alt: "Guests relaxing in the flybridge lounge", label: "A slower kind of afternoon." },
  { image: flybridgeHotTub, alt: "Flybridge hot tub with marina views", label: "Make yourself at home." },
];

export const AMENITIES = [
  "Private staterooms",
  "Expansive outdoor spaces",
  "Flybridge lounging",
  "Alfresco dining",
  "Hot tub",
  "Indoor & outdoor gathering areas",
];
