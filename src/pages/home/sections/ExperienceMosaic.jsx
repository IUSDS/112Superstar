import { gallery1, highlight2, imgOne, imgTwo } from "../../../assets/images";
import Photo from "../../../components/ui/Photo";
import Reveal from "../../../components/ui/Reveal";
import SectionHead from "../../../components/ui/SectionHead";
import "./ExperienceMosaic.css";

const MOSAIC_SIZES = "(max-width: 760px) 50vw, 36vw";

export default function ExperienceMosaic() {
  return (
    <section id="experience" className="section">
      <SectionHead
        eyebrow="THE EXPERIENCE"
        title={
          <>
            Seven days.
            <br />
            Endless ways to spend them.
          </>
        }
      >
        <p>
          This is more than time aboard a yacht.
          <br />
          Your itinerary is built around how you want to spend your time.
        </p>
      </SectionHead>

      <div className="mosaic">
        <Reveal className="mosaic-col">
          <Photo
            image={imgOne}
            alt="Friends enjoying drinks aboard Superstar"
            caption="Time, beautifully spent."
            sizes={MOSAIC_SIZES}
          />
          <div className="blue-tile">
            <strong>Slow mornings.</strong>
            <p>With nowhere else to be.</p>
          </div>
        </Reveal>

        <Reveal className="mosaic-col">
          <div className="blue-tile">
            <strong>Your own pace.</strong>
            <p>Leave the everyday behind.</p>
          </div>
          <Photo
            image={gallery1}
            alt="Superstar at anchor with water toys in clear Gulf water"
            caption="Swimming in clear Gulf waters."
            sizes={MOSAIC_SIZES}
          />
        </Reveal>

        <Reveal className="mosaic-col">
          <Photo
            className="short"
            image={highlight2}
            alt="A freshly prepared spread aboard the yacht"
            caption="Lunch prepared onboard."
            sizes={MOSAIC_SIZES}
          />
          <Photo
            image={imgTwo}
            alt="Friends enjoying sunset drinks on the yacht"
            caption="Sunset drinks. No rush."
            sizes={MOSAIC_SIZES}
          />
        </Reveal>
      </div>
    </section>
  );
}
