import { PRICING_NOTES } from "../../data/charters";
import "./PricingNotes.css";

export default function PricingNotes() {
  return (
    <section className="section pricing-notes">
      <div>
        <div className="eyebrow">BEFORE YOU BOOK</div>
        <h2>A few details.</h2>
      </div>
      <ul>
        {PRICING_NOTES.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  );
}
