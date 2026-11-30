import { diningCelebration } from "../../assets/images";
import CallLink from "../../components/ui/CallLink";
import Photo from "../../components/ui/Photo";
import Reveal from "../../components/ui/Reveal";
import "./PrivateChef.css";

export default function PrivateChef() {
  return (
    <section className="section feature-split" id="private-chef">
      <Reveal>
        <div className="eyebrow">PRIVATE CHEF</div>
        <h2>
          Good food.
          <br />
          Exceptional surroundings.
        </h2>
        <div className="detail-block">
          <h3>A menu planned with you.</h3>
          <p>
            A private chef can be added to any charter, including 4-hour trips, for an additional fee. Plan your
            menu directly with the chef around your tastes, dietary preferences and occasion.
          </p>
        </div>
        <p className="chef-price-note">
          Private chef service is optional and is not included in the base charter price.
        </p>
        <CallLink>Discuss your private chef</CallLink>
      </Reveal>
      <Photo
        image={diningCelebration}
        alt="A colorful dining table prepared for a celebration aboard Superstar"
        sizes="(max-width: 760px) 100vw, 45vw"
      />
    </section>
  );
}
