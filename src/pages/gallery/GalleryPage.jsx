import { exterior3, gallery35Hero } from "../../assets/images";
import ClosingCta from "../../components/sections/ClosingCta";
import GuestCapacity from "../../components/sections/GuestCapacity";
import PageHero from "../../components/sections/PageHero";
import CtaLink from "../../components/ui/CtaLink";
import PhotoGallery from "./PhotoGallery";

export default function GalleryPage() {
  return (
    <>
      <PageHero
        compact
        image={exterior3}
        alt="Superstar yacht experience"
        eyebrow="THE GALLERY"
        title={
          <>
            Step aboard
            <br />
            Superstar.
          </>
        }
        text="Explore the spaces, details and on-water moments that define Florida’s Gulf Coast superyacht living."
        actions={<CtaLink href="#photo-gallery">Explore the gallery</CtaLink>}
      />
      <GuestCapacity />
      <PhotoGallery />
      <ClosingCta
        compact
        image={gallery35Hero}
        alt="Superstar on the Gulf Coast"
        eyebrow="YOUR SUPERSTAR EXPERIENCE"
        title="Picture yourself here."
        text="A few hours. A full day. A week to call your own."
        action={<CtaLink href="/pricing">Choose your experience</CtaLink>}
      />
    </>
  );
}
