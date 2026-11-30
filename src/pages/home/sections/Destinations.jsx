import { useRef, useState } from "react";
import Arrow from "../../../components/ui/Arrow";
import Img from "../../../components/ui/Img";
import SectionHead from "../../../components/ui/SectionHead";
import { COAST_ROUTES } from "../../../data/destinations";
import { openItinerary } from "../openItinerary";
import "./Destinations.css";

const PLACE_SIZES = "(max-width: 600px) 100vw, (max-width: 1050px) 50vw, 33vw";

/** "Follow the coast": accessible tabs switching between the two directions. */
export default function Destinations() {
  const [activeId, setActiveId] = useState(COAST_ROUTES[0].id);
  const tabRefs = useRef([]);

  const handleKeyDown = (event, index) => {
    const last = COAST_ROUTES.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActiveId(COAST_ROUTES[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="destinations" className="section destinations">
      <SectionHead eyebrow="DESTINATIONS" title="Follow the coast.">
        <p>
          Start in Sarasota. Choose your direction. Discover the places that make you want to stay a little
          longer.
        </p>
      </SectionHead>

      <div className="coast-selector" role="tablist" aria-label="Choose your cruising direction">
        {COAST_ROUTES.map((route, index) => {
          const selected = route.id === activeId;
          return (
            <button
              key={route.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`${route.id}-tab`}
              type="button"
              role="tab"
              aria-controls={`${route.id}-places`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(route.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              <span>{route.label}</span>
              <strong>{route.tagline}</strong>
            </button>
          );
        })}
      </div>

      {COAST_ROUTES.map((route) => (
        <div
          key={route.id}
          id={`${route.id}-places`}
          className="coast-panel"
          role="tabpanel"
          aria-labelledby={`${route.id}-tab`}
          tabIndex={0}
          hidden={route.id !== activeId}
        >
          <div className="coast-photo-grid">
            {route.places.map((place, index) => (
              <article className="coast-place" key={place.name}>
                <Img image={place.image} alt={place.alt ?? `${place.name} waterfront`} sizes={PLACE_SIZES} />
                <div className="coast-place-copy">
                  <span className="coast-number">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{place.name}</h3>
                  <p>{place.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="coast-route-link">
            <p>{route.summary}</p>
            <a className="textlink" href={`#${route.itineraryId}`} onClick={() => openItinerary(route.itineraryId)}>
              {route.linkLabel}
              <Arrow />
            </a>
          </div>
        </div>
      ))}
    </section>
  );
}
