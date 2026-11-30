import {
  diningSunsetTable,
  gallery35Hero,
  gallery6,
  hero3,
  imgThree,
  inclusiveEscapeJetSki,
  professionalCrew,
} from "../../assets/images";
import { BOOKING, RATE_DISCLAIMER } from "../../config/site";
import ClosingCta from "../../components/sections/ClosingCta";
import FeatureGrid from "../../components/sections/FeatureGrid";
import GuestCapacity from "../../components/sections/GuestCapacity";
import IntroLine from "../../components/sections/IntroLine";
import PageHero from "../../components/sections/PageHero";
import CtaLink from "../../components/ui/CtaLink";
import SectionHead from "../../components/ui/SectionHead";
import PrivateChef from "./PrivateChef";

const HIGHLIGHTS = [
  {
    image: inclusiveEscapeJetSki,
    alt: "Jet ski adventures",
    title: "Jet ski adventures",
    text: "Add one or two jet skis for an additional fee and enjoy more time on the water.",
  },
  {
    image: gallery6,
    alt: "Space to unwind",
    title: "Space to unwind",
    text: "Settle into the yacht’s outdoor lounges and take in the coastline.",
  },
  {
    image: professionalCrew,
    alt: "Four members of the Superstar professional crew aboard the yacht",
    title: "Professional crew",
    text: "Meet the people who help make your time aboard Superstar memorable.",
  },
];

const EXTRAS = [
  {
    image: diningSunsetTable,
    alt: "Yacht dining table set for dinner overlooking the water at sunset",
    title: "Private chef",
    text: "Add a private chef to any charter, including a four-hour trip. Plan your menu directly with the chef.",
  },
  {
    image: inclusiveEscapeJetSki,
    alt: "Party package",
    title: "Party package",
    text: "Add the party package with two jet skis for an additional fee.",
  },
  {
    image: imgThree,
    alt: "Professional photography",
    title: "Professional photography",
    text: "Add a professional photographer to capture your time aboard.",
  },
];

export default function FullDayPage() {
  return (
    <>
      <PageHero
        compact
        image={hero3}
        alt="Superstar yacht experience"
        eyebrow="THE FULL DAY EXPERIENCE"
        title={
          <>
            Bringing the Caribbean
            <br />
            to Sarasota Bay.
          </>
        }
        text={
          <>
            Eight hours to make the water your own. From $9,995 base price, with your choice of optional extras.
            Private chef not included.
            <span className="rate-disclaimer">{RATE_DISCLAIMER}</span>
          </>
        }
        actions={<CtaLink href={BOOKING.fullDay}>Book your full day</CtaLink>}
      />
      <GuestCapacity />
      <IntroLine
        items={[
          "8 HOURS ON THE WATER",
          "UP TO 12 GUESTS",
          <>
            FROM $9,995 BASE PRICE
            <small className="rate-disclaimer">{RATE_DISCLAIMER}</small>
          </>,
        ]}
      />

      <section className="section">
        <SectionHead
          eyebrow="THE 8-HOUR SUPERSTAR EXPERIENCE"
          title={
            <>
              Your yacht.
              <br />
              Your day on the Gulf.
            </>
          }
        >
          <p>
            Cruise, relax and make the most of a full day aboard. Personalize your charter with optional experiences
            for an additional fee.
          </p>
        </SectionHead>
        <FeatureGrid items={HIGHLIGHTS} />
      </section>

      <section className="section">
        <SectionHead
          eyebrow="MAKE THE DAY YOUR OWN"
          title={
            <>
              A little more
              <br />
              of what you love.
            </>
          }
        >
          <p>Choose the extras that suit your group. Add-ons are priced separately from the charter.</p>
        </SectionHead>
        <FeatureGrid items={EXTRAS} />
      </section>

      <PrivateChef />

      <ClosingCta
        compact
        image={gallery35Hero}
        alt="Superstar on the Gulf Coast"
        eyebrow="YOUR SUPERSTAR EXPERIENCE"
        title={
          <>
            This is how you
            <br />
            own the day.
          </>
        }
        text="Adventure, relaxation and time together on Florida’s Gulf Coast."
        action={<CtaLink href={BOOKING.fullDay}>Book your full day</CtaLink>}
      />
    </>
  );
}
