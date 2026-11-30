// Image registry.
//
// Every photo used outside the gallery is imported here once, with a preset
// query that generates responsive WebP variants at build time:
//   ?hero        full-bleed banners (640–1920w)
//   ?responsive  cards, grids and sliders (480–1600w)
// See vite.config.js for the presets. To swap a photo, replace the file (or
// the path below); every component using it picks up the change.

// Heroes & full-bleed banners
import exterior3 from "./exterior-3.webp?hero";
import mobileHero from "./mobile-hero.webp?hero";
import hero3 from "./hero3.webp?hero";
import gallery35Hero from "./gallery35.webp?hero";

// Lifestyle & yacht photography
import imgOne from "./imgOne.webp?responsive";
import imgTwo from "./imgTwo.webp?responsive";
import imgThree from "./imgThree.webp?responsive";
import highlight2 from "./highlight2.webp?responsive";
import gallery1 from "./gallery1.webp?responsive";
import gallery3 from "./gallery3.webp?responsive";
import gallery6 from "./gallery6.webp?responsive";
import gallery35 from "./gallery35.webp?responsive";
import inclusiveEscapeJetSki from "./inclusiveEscapeJetSki.webp?responsive";
import diningSunsetTable from "./dining-sunset-table.webp?responsive";
import diningCelebration from "./dining-celebration.webp?responsive";
import professionalCrew from "./superstar-professional-crew.webp?responsive";

// Yacht photography from the gallery library (src/assets/images/gallery)
import yachtAtAnchor from "./gallery/exterior/exterior-001.webp?responsive";
import flybridgeHotTub from "./gallery/exterior/exterior-003.webp?responsive";
import flybridgeLounge from "./gallery/exterior/exterior-014.webp?responsive";
import salonLounge from "./gallery/interiors/salon/salon-02.webp?responsive";
import formalDining from "./gallery/interiors/salon/salon-04.webp?responsive";

// Pricing cards
import detailedPricing1 from "./detailedPricing1.webp?responsive";
import detailedPricing2 from "./detailedPricing2.webp?responsive";
import detailedPricing3 from "./detailedPricing3.webp?responsive";
import detailedPricing4 from "./detailedPricing4.webp?responsive";

// Destinations & itineraries
import sarasotaBayfront from "./sarasota-bayfront.jpg?responsive";
import floridaKeys from "./florida-keys.jpg?responsive";
import dryTortugas from "./dry-tortugas.jpg?responsive";
import bocaGrande from "./destinations/boca-grande.webp?responsive";
import portCharlotte from "./destinations/port-charlotte.webp?responsive";
import captiva from "./destinations/captiva.webp?responsive";
import capeCoral from "./destinations/cape-coral.webp?responsive";
import naples from "./destinations/naples.webp?responsive";
import marcoIsland from "./destinations/marco-island.webp?responsive";
import longboatKey from "./destinations/longboat-key.webp?responsive";
import vinoy from "./destinations/vinoy.webp?responsive";
import tampa from "./destinations/tampa.webp?responsive";
import clearwater from "./destinations/clearwater.webp?responsive";
import destin from "./destinations/destin.webp?responsive";

export {
  exterior3,
  mobileHero,
  hero3,
  gallery35Hero,
  imgOne,
  imgTwo,
  imgThree,
  highlight2,
  gallery1,
  gallery3,
  gallery6,
  gallery35,
  inclusiveEscapeJetSki,
  diningSunsetTable,
  diningCelebration,
  professionalCrew,
  yachtAtAnchor,
  flybridgeHotTub,
  flybridgeLounge,
  salonLounge,
  formalDining,
  detailedPricing1,
  detailedPricing2,
  detailedPricing3,
  detailedPricing4,
  sarasotaBayfront,
  floridaKeys,
  dryTortugas,
  bocaGrande,
  portCharlotte,
  captiva,
  capeCoral,
  naples,
  marcoIsland,
  longboatKey,
  vinoy,
  tampa,
  clearwater,
  destin,
};
