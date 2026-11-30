import { imgThree } from "../../../assets/images";
import CallLink from "../../../components/ui/CallLink";
import Photo from "../../../components/ui/Photo";
import Reveal from "../../../components/ui/Reveal";
import "./BuiltAroundYou.css";

export default function BuiltAroundYou() {
  return (
    <section id="charter" className="section built">
      <Reveal>
        <div className="eyebrow">YOUR CHARTER</div>
        <h2>Built around you.</h2>
        <p>There is no single way to spend seven days aboard Superstar.</p>
        <p>
          Come for the coast. Come for time with family. Come with friends. Celebrate something important. Or simply
          leave the schedule behind.
        </p>
        <p>We help shape the route, the onboard experience and the details around the way you want to travel.</p>
        <CallLink>Start planning your charter</CallLink>
      </Reveal>
      <Photo
        reveal
        image={imgThree}
        alt="Friends celebrating together aboard Superstar at sunset"
        sizes="(max-width: 760px) 100vw, 45vw"
      />
    </section>
  );
}
