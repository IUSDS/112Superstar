import { gallery3, gallery6, imgTwo } from "../../../assets/images";
import CallLink from "../../../components/ui/CallLink";
import FeatureGrid from "../../../components/sections/FeatureGrid";
import SectionHead from "../../../components/ui/SectionHead";

const MOMENTS = [
  {
    image: gallery6,
    alt: "Open-air lounge with views across the water",
    title: "Morning",
    kicker: "A SLOWER START",
    text: "Coffee on deck while the coastline comes into view.",
  },
  {
    image: gallery3,
    alt: "Guests stretched out on the yacht’s bow sunpads",
    title: "Afternoon",
    kicker: "FOLLOW YOUR CURIOSITY",
    text: "Swim. Explore by tender. Spend hours on the water or simply stay aboard.",
  },
  {
    image: imgTwo,
    alt: "Sunset gathering on Superstar",
    title: "Evening",
    kicker: "STAY A LITTLE LONGER",
    text: "Dinner outside. Sunset from the flybridge. Another night somewhere different.",
  },
];

export default function DayAboard() {
  return (
    <section id="day" className="section">
      <SectionHead
        eyebrow="A DAY ABOARD"
        title={
          <>
            Nowhere to be.
            <br />
            Except here.
          </>
        }
      >
        <CallLink className="textlink">Imagine your week</CallLink>
      </SectionHead>
      <FeatureGrid items={MOMENTS} />
    </section>
  );
}
