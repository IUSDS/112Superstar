import { exterior3, mobileHero } from "../../assets/images";
import CallLink from "../../components/ui/CallLink";
import { HERO_VIDEO } from "../../config/site";
import ClosingCta from "../../components/sections/ClosingCta";
import GuestCapacity from "../../components/sections/GuestCapacity";
import IntroLine from "../../components/sections/IntroLine";
import PageHero from "../../components/sections/PageHero";
import CtaLink from "../../components/ui/CtaLink";
import BuiltAroundYou from "./sections/BuiltAroundYou";
import DayAboard from "./sections/DayAboard";
import Destinations from "./sections/Destinations";
import Dining from "./sections/Dining";
import ExperienceMosaic from "./sections/ExperienceMosaic";
import Itineraries from "./sections/Itineraries";
import UltimateTrips from "./sections/UltimateTrips";
import YachtGallery from "./sections/YachtGallery";

export default function HomePage() {
  return (
    <>
      <PageHero
        image={exterior3}
        mobileImage={mobileHero}
        video={HERO_VIDEO}
        mirror
        alt="Superstar yacht cruising on open water"
        title={
          <>
            Your week. Your yacht.
            <br />
            Your Gulf Coast.
          </>
        }
        text="Wake up somewhere new. Spend the afternoon on the water. Dine under the stars. Stay longer when somewhere feels right."
        actions={
          <div className="hero-actions">
            <CtaLink href="#experience" className="button light">
              Explore the 7-day experience
            </CtaLink>
          </div>
        }
      />
      <GuestCapacity />
      <IntroLine items={["112 FEET. ALL YOURS.", "SEVEN DAYS. YOUR PACE.", "FLORIDA’S GULF COAST"]} />

      <ExperienceMosaic />
      <Destinations />
      <Itineraries />
      <UltimateTrips />
      <DayAboard />
      <Dining />
      <YachtGallery />
      <BuiltAroundYou />

      <ClosingCta
        image={exterior3}
        alt="Superstar cruising Florida’s Gulf Coast"
        eyebrow="THE COAST IS CALLING"
        title={
          <>
            Seven days can feel
            <br />
            very different from here.
          </>
        }
        text={
          <>
            See more of the coast. Stay longer. Go farther.
            <br />
            Make the yacht your home for the week.
          </>
        }
        subtitle="Your Superstar experience starts here."
        action={<CallLink className="button light">Plan your 7-day charter</CallLink>}
      />
    </>
  );
}
