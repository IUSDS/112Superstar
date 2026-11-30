import { useEffect } from "react";
import CallLink from "../../../components/ui/CallLink";
import Img from "../../../components/ui/Img";
import Reveal from "../../../components/ui/Reveal";
import SectionHead from "../../../components/ui/SectionHead";
import { ITINERARIES } from "../../../data/itineraries";
import { openItinerary } from "../openItinerary";
import "./Itineraries.css";

/** Two sample seven-day routes in native, keyboard-accessible accordions. */
export default function Itineraries() {
  // Arriving with #southbound-itinerary / #northbound-itinerary opens that card.
  useEffect(() => {
    const syncWithHash = () => openItinerary(decodeURIComponent(window.location.hash.slice(1)));
    syncWithHash();
    window.addEventListener("hashchange", syncWithHash);
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, []);

  return (
    <section id="gulf-itineraries" className="section gulf-itineraries">
      <SectionHead
        eyebrow="YOUR WEEK, IN PERSPECTIVE"
        title={
          <>
            Seven days.
            <br />
            Two ways to follow the Gulf.
          </>
        }
      >
        <p>
          A memorable week doesn’t have to reach the Keys. These sample routes leave room for time aboard, local
          exploring and unhurried stops.
        </p>
      </SectionHead>

      <div className="itinerary-grid">
        {ITINERARIES.map((route) => (
          <Reveal as="article" className="itinerary-card" id={route.id} key={route.id}>
            <div className="itinerary-photo">
              <Img image={route.image} alt={route.alt} sizes="(max-width: 760px) 100vw, 46vw" />
              <div>
                <span>SEVEN-DAY ROUTE IDEA</span>
                <h3>{route.title}</h3>
              </div>
            </div>

            <div className="itinerary-copy">
              <details className="itinerary-accordion">
                <summary>
                  <p className="itinerary-summary">{route.summary}</p>
                  <span className="itinerary-toggle">
                    <span className="when-closed">View 7-day itinerary</span>
                    <span className="when-open">Hide itinerary</span>
                    <span className="itinerary-chevron" aria-hidden="true" />
                  </span>
                </summary>

                <div className="itinerary-expanded">
                  <ol className="itinerary-days">
                    {route.days.map((day, index) => (
                      <li key={day.title + index}>
                        <span className="itinerary-day">Day {index + 1}</span>
                        <div>
                          <h4>{day.title}</h4>
                          <p>{day.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <p className="itinerary-extension">
                    <strong>{route.extension.lead}</strong> {route.extension.text}
                  </p>
                  <CallLink>{route.ctaLabel}</CallLink>
                </div>
              </details>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="itinerary-note">
        Sample itineraries for inspiration. Stops, overnight arrangements and travel days are planned with the
        charter team around your dates, preferences, weather and availability.
      </p>
    </section>
  );
}
