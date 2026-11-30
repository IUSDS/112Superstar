import { gallery35Hero } from "../../assets/images";
import { SITE } from "../../config/site";
import ClosingCta from "../../components/sections/ClosingCta";
import GuestCapacity from "../../components/sections/GuestCapacity";
import PageHero from "../../components/sections/PageHero";
import CtaLink from "../../components/ui/CtaLink";
import CharterOptions from "./CharterOptions";
import OptionalExtras from "./OptionalExtras";
import PricingNotes from "./PricingNotes";

export default function PricingPage() {
  return (
    <>
      <PageHero
        compact
        image={gallery35Hero}
        alt="Superstar yacht experience"
        eyebrow="CHARTER PRICING"
        title={
          <>
            Choose your
            <br />
            Superstar experience.
          </>
        }
        text="A few hours on the Gulf. An entire day to unwind. Or a longer escape shaped around you."
        actions={<CtaLink href="#charter-options">Explore charter options</CtaLink>}
      />
      <GuestCapacity />
      <CharterOptions />
      <OptionalExtras />
      <PricingNotes />
      <ClosingCta
        compact
        image={gallery35Hero}
        alt="Superstar on the Gulf Coast"
        eyebrow="YOUR SUPERSTAR EXPERIENCE"
        title={
          <>
            Your time on the water.
            <br />
            Let’s make it yours.
          </>
        }
        text="Speak with our team to find the right charter for your plans."
        action={<CtaLink href={SITE.phone.href}>Call {SITE.phone.label}</CtaLink>}
      />
    </>
  );
}
