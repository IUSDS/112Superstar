import { dryTortugas, floridaKeys } from "../../../assets/images";
import CallLink from "../../../components/ui/CallLink";
import Img from "../../../components/ui/Img";
import Reveal from "../../../components/ui/Reveal";
import SectionHead from "../../../components/ui/SectionHead";
import "./UltimateTrips.css";

const TRIPS = [
  {
    image: floridaKeys,
    alt: "Turquoise water and mangrove islands in the Florida Keys",
    eyebrow: "AN ULTIMATE ISLAND ESCAPE",
    title: "The Florida Keys",
    text: "Turquoise water, island stops and a journey designed for the time it takes to get there.",
    cta: "Discuss a Keys itinerary",
  },
  {
    image: dryTortugas,
    alt: "Fort Jefferson and the surrounding waters of Dry Tortugas",
    eyebrow: "BEYOND THE EVERYDAY",
    title: "Dry Tortugas",
    text: "A distinctive destination for an ambitious itinerary, thoughtfully planned with the charter team.",
    cta: "Discuss a Dry Tortugas itinerary",
  },
];

export default function UltimateTrips() {
  return (
    <section id="ultimate-trips" className="section ultimate-trips">
      <SectionHead
        eyebrow="THE ULTIMATE TRIPS"
        title={
          <>
            For those who
            <br />
            want to go farther.
          </>
        }
      >
        <p>
          The Florida Keys and Dry Tortugas are special, longer-range adventures. Plan them around the extra
          passage time and the experience you want to enjoy.
        </p>
      </SectionHead>

      <div className="ultimate-grid">
        {TRIPS.map((trip) => (
          <Reveal as="article" className="ultimate-card" key={trip.title}>
            <Img image={trip.image} alt={trip.alt} sizes="(max-width: 760px) 100vw, 46vw" />
            <div>
              <div className="eyebrow">{trip.eyebrow}</div>
              <h3>{trip.title}</h3>
              <p>{trip.text}</p>
              <CallLink className="textlink">{trip.cta}</CallLink>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
