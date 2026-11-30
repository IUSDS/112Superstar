import Img from "../ui/Img";
import HeroVideo from "./HeroVideo";
import "./PageHero.css";

/**
 * Full-viewport photographic opening used at the top of every page.
 *
 * - `compact` renders the shorter inner-page variant.
 * - `mobileImage` art-directs a separate portrait photo for phones.
 * - `mirror` flips the photo horizontally.
 * - `actions` sits beside the intro copy (buttons/links).
 * - `video` ({ desktop, mobile } MP4 URLs) adds a muted background film that
 *   fades in over the photo once the page is idle (see HeroVideo).
 *
 * The photo is the page's LCP element, so it loads eagerly at high priority.
 */
export default function PageHero({
  image,
  mobileImage,
  alt,
  video,
  mirror = false,
  compact = false,
  eyebrow,
  title,
  text,
  actions,
}) {
  const photo = (
    <Img
      className={mirror ? "hero-photo is-mirrored" : "hero-photo"}
      image={image}
      alt={alt}
      sizes="100vw"
      priority
    />
  );

  return (
    <section className={compact ? "hero subhero" : "hero"}>
      {mobileImage ? (
        <picture>
          <source
            media="(max-width: 760px)"
            sizes="100vw"
            srcSet={mobileImage.sources?.webp ?? mobileImage.img.src}
            width={mobileImage.img.w}
            height={mobileImage.img.h}
          />
          {photo}
        </picture>
      ) : (
        photo
      )}
      {video && <HeroVideo video={video} />}
      <div className="hero-shade" />
      <div className="hero-content">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        <div className="hero-bottom">
          <p>{text}</p>
          {actions}
        </div>
      </div>
    </section>
  );
}
