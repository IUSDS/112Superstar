import SectionHead from "../../components/ui/SectionHead";
import { EXTRAS } from "../../data/charters";
import "./OptionalExtras.css";

export default function OptionalExtras() {
  return (
    <section className="section navy-section">
      <SectionHead eyebrow="OPTIONAL EXTRAS" title="Make it yours.">
        <p>Available for an additional fee on all charter lengths, including 4- and 6-hour charters.</p>
      </SectionHead>

      <div className="upgrade-grid">
        {EXTRAS.map((extra) => (
          <article key={extra.title}>
            <div className="eyebrow">{extra.eyebrow}</div>
            <h3>{extra.title}</h3>
            <p>{extra.text}</p>
          </article>
        ))}
      </div>

      <p className="extras-note">
        All extras are optional and charged separately. Ask the charter team for current add-on pricing.
      </p>
    </section>
  );
}
