import Img from "./Img";
import Reveal from "./Reveal";

/** Rounded photo frame with optional caption overlay and scroll reveal. */
export default function Photo({ image, alt, sizes, caption, className, reveal = false, priority }) {
  const classes = ["photo", caption && "has-caption", className].filter(Boolean).join(" ");
  const content = (
    <>
      <Img image={image} alt={alt} sizes={sizes} priority={priority} />
      {caption && <span className="caption">{caption}</span>}
    </>
  );

  return reveal ? <Reveal className={classes}>{content}</Reveal> : <div className={classes}>{content}</div>;
}
