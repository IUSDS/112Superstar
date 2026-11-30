/**
 * Responsive <img> for images imported with a `?responsive` or `?hero` preset
 * (see vite.config.js). Emits srcset/sizes plus intrinsic width/height so the
 * browser downloads the right size and reserves space before it arrives.
 *
 * `priority` marks the LCP image: eager, high fetch priority.
 */
export default function Img({ image, alt, sizes = "100vw", priority = false, className, ...rest }) {
  const srcSet = image.sources?.webp;

  return (
    <img
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? undefined : "async"}
      sizes={srcSet ? sizes : undefined}
      srcSet={srcSet}
      src={image.img.src}
      width={image.img.w}
      height={image.img.h}
      alt={alt}
      {...rest}
    />
  );
}
