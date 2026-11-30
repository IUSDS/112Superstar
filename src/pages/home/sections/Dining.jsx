import { diningSunsetTable } from "../../../assets/images";
import Photo from "../../../components/ui/Photo";
import Reveal from "../../../components/ui/Reveal";
import "./Dining.css";

const DINING_MOMENTS = [
  "Breakfast overlooking the water.",
  "Lunch between destinations.",
  "Cocktails before sunset.",
  "Dinner beneath an open sky.",
];

export default function Dining() {
  return (
    <section id="dining" className="dining">
      <Photo
        image={diningSunsetTable}
        alt="Alfresco dining table set aboard the yacht overlooking the water at sunset"
        sizes="(max-width: 760px) 100vw, 53vw"
      />
      <Reveal className="dining-copy">
        <div className="eyebrow">DINING</div>
        <h2>
          Dinner tastes
          <br />
          different out here.
        </h2>
        <p>
          Add a private chef to any charter, including 4-hour trips, for an additional fee. Plan your menu directly
          with the chef.
        </p>
        <div className="dining-lines">
          {DINING_MOMENTS.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <p className="last">The experience follows your pace.</p>
      </Reveal>
    </section>
  );
}
