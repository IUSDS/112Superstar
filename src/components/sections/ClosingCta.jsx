import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";
import "./ClosingCta.css";

/** Full-bleed photo banner with a centred call to action, closing each page. */
export default function ClosingCta({ image, alt, eyebrow, title, text, subtitle, action, compact = false }) {
  return (
    <section className={compact ? "closing compact-closing" : "closing"}>
      <Photo image={image} alt={alt} sizes="100vw" />
      <Reveal className="closing-copy">
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
        <p>{text}</p>
        {subtitle && <h3>{subtitle}</h3>}
        {action}
      </Reveal>
    </section>
  );
}
