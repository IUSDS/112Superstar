import Reveal from "./Reveal";

/**
 * Section heading: eyebrow + title on the left, supporting copy (children)
 * on the right. Stacks on mobile.
 */
export default function SectionHead({ eyebrow, title, children }) {
  return (
    <Reveal className="section-head">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2>{title}</h2>
      </div>
      {children}
    </Reveal>
  );
}
