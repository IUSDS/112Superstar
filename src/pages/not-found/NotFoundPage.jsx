import { gallery35Hero } from "../../assets/images";
import PageHero from "../../components/sections/PageHero";
import CtaLink from "../../components/ui/CtaLink";

export default function NotFoundPage() {
  return (
    <PageHero
      compact
      image={gallery35Hero}
      alt="Superstar at anchor on the Gulf Coast"
      eyebrow="PAGE NOT FOUND"
      title={
        <>
          This page has
          <br />
          sailed on.
        </>
      }
      text="The page you’re looking for doesn’t exist or has moved."
      actions={<CtaLink href="/">Back to home</CtaLink>}
    />
  );
}
