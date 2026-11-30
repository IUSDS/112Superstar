import { RATE_DISCLAIMER } from "../../config/site";
import CtaLink from "../../components/ui/CtaLink";
import Photo from "../../components/ui/Photo";
import Reveal from "../../components/ui/Reveal";
import SectionHead from "../../components/ui/SectionHead";
import { CHARTERS, formatPrice } from "../../data/charters";
import "./CharterOptions.css";

export default function CharterOptions() {
  return (
    <section className="section" id="charter-options">
      <SectionHead
        eyebrow="EVERY CHARTER, EXPLORED"
        title={
          <>
            How long will
            <br />
            you stay?
          </>
        }
      >
        <p>
          Day charters welcome up to 12 guests; overnight trips welcome up to 8. Choose your duration and add the
          extras that suit your plans.
        </p>
      </SectionHead>

      <div className="price-cards">
        {CHARTERS.map((charter) => (
          <Reveal as="article" className="price-card" key={charter.id}>
            <Photo
              image={charter.image}
              alt={charter.title}
              sizes="(max-width: 760px) 100vw, (max-width: 1000px) 46vw, 23vw"
            />
            <div className="price-card-copy">
              <div className="eyebrow">{charter.duration}</div>
              <h3>{charter.title}</h3>
              <div className="charter-price">
                <span>From</span>
                {formatPrice(charter.price)}
                {charter.unit && (
                  <>
                    {" "}
                    <small>{charter.unit}</small>
                  </>
                )}
              </div>
              <p className="rate-disclaimer">{RATE_DISCLAIMER}</p>
              <p>{charter.description}</p>
              {charter.extrasNote && <p className="short-charter-extras">{charter.extrasNote}</p>}
              <ul>
                {charter.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              {charter.caveat && <p className="price-caveat">{charter.caveat}</p>}
              <CtaLink href={charter.cta.href}>{charter.cta.label}</CtaLink>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
