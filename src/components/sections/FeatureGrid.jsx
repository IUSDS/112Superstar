import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";
import "./FeatureGrid.css";

/**
 * Three-up photo cards. Items with a `kicker` use the "A day aboard" title
 * row (title + small caps label); others use a plain card heading.
 */
export default function FeatureGrid({ items }) {
  return (
    <div className="day-grid">
      {items.map((item) => (
        <Reveal as="article" key={item.title}>
          <Photo image={item.image} alt={item.alt} sizes="(max-width: 760px) 100vw, 31vw" />
          {item.kicker ? (
            <div className="day-title">
              <h3>{item.title}</h3>
              <span>{item.kicker}</span>
            </div>
          ) : (
            <h3 className="card-heading">{item.title}</h3>
          )}
          <p>{item.text}</p>
        </Reveal>
      ))}
    </div>
  );
}
