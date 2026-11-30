import { useRef, useState } from "react";
import Arrow, { ArrowIcon } from "../../../components/ui/Arrow";
import Lightbox from "../../../components/ui/Lightbox";
import Photo from "../../../components/ui/Photo";
import SectionHead from "../../../components/ui/SectionHead";
import { AMENITIES, YACHT_PHOTOS } from "../../../data/yacht";
import { prefersReducedMotion } from "../../../lib/reveal";
import "./YachtGallery.css";

const SLIDE_GAP = 20;

/** "The yacht": horizontal photo slider with a lightbox and amenities list. */
export default function YachtGallery() {
  const trackRef = useRef(null);
  const [activePhoto, setActivePhoto] = useState(null);

  const slide = (direction) => {
    const track = trackRef.current;
    const item = track?.querySelector(".gallery-item");
    if (!item) return;
    track.scrollBy({
      left: direction * (item.offsetWidth + SLIDE_GAP),
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
  };

  const view = (photo) => setActivePhoto({ image: photo.image, alt: photo.alt, caption: photo.label });

  return (
    <section id="yacht" className="section">
      <SectionHead
        eyebrow="THE YACHT"
        title={
          <>
            112 feet of space
            <br />
            to make your own.
          </>
        }
      >
        <div>
          <p>Superstar gives you room to gather, unwind and disappear for a while.</p>
          <div className="gallery-toolbar">
            <button type="button" className="round" aria-label="Previous yacht photo" onClick={() => slide(-1)}>
              <Arrow flip />
            </button>
            <button type="button" className="round" aria-label="Next yacht photo" onClick={() => slide(1)}>
              <ArrowIcon />
            </button>
            <span className="gallery-toolbar-hint">EXPLORE THE GALLERY</span>
          </div>
        </div>
      </SectionHead>

      <div className="gallery-track" ref={trackRef}>
        {YACHT_PHOTOS.map((photo) => (
          <button
            type="button"
            className="gallery-item"
            key={photo.label}
            aria-label={`View photo: ${photo.alt}`}
            onClick={() => view(photo)}
          >
            <Photo image={photo.image} alt={photo.alt} sizes="(max-width: 760px) 88vw, 63vw" />
            <span className="gallery-label">
              {photo.label}
              <Arrow />
            </span>
          </button>
        ))}
      </div>

      <div className="amenities">
        {AMENITIES.map((amenity) => (
          <span key={amenity}>{amenity}</span>
        ))}
      </div>

      <div className="yacht-outro">
        <p>Everything you need for days that turn naturally into nights.</p>
        <button type="button" className="textlink" onClick={() => view(YACHT_PHOTOS[0])}>
          Step aboard Superstar
          <Arrow />
        </button>
      </div>

      <Lightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </section>
  );
}
