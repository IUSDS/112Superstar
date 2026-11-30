import { useEffect, useRef, useState } from "react";

const DESKTOP_QUERY = "(min-width: 1024px)";
const SLOW_CONNECTIONS = ["slow-2g", "2g", "3g"];

// Video is an enhancement: skip it when motion or data use should be minimal.
function shouldSkipVideo() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  const connection = navigator.connection;
  return Boolean(connection?.saveData || SLOW_CONNECTIONS.includes(connection?.effectiveType));
}

// Resolves after the page has fully loaded and the browser is idle, so the
// video never competes with the hero photo (LCP) or hydration.
function afterPageIsIdle(callback) {
  let idleId;
  let timer;
  const schedule = () => {
    if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(callback, { timeout: 2500 });
    else timer = window.setTimeout(callback, 1200);
  };
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });

  return () => {
    window.removeEventListener("load", schedule);
    if (idleId) window.cancelIdleCallback(idleId);
    window.clearTimeout(timer);
  };
}

/**
 * Muted, looping background film for the hero. Renders nothing on the server
 * and until the page is idle; the hero photo underneath stays the LCP image
 * and remains visible until the film is actually playing.
 *
 * `video` = { desktop: url, mobile: url } (1080p / 720p MP4).
 */
export default function HeroVideo({ video }) {
  const ref = useRef(null);
  const [src, setSrc] = useState(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!video || shouldSkipVideo()) return undefined;
    return afterPageIsIdle(() => {
      setSrc(window.matchMedia(DESKTOP_QUERY).matches ? video.desktop : video.mobile ?? video.desktop);
    });
  }, [video]);

  // Plays continuously while the hero is on screen; idles while scrolled out
  // of view (invisible to visitors, saves CPU and battery).
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) element.play().catch(() => {});
      else element.pause();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [src]);

  if (!src) return null;

  return (
    <video
      ref={(element) => {
        ref.current = element;
        // Muted autoplay must be set as a property for every browser to allow it.
        if (element) element.muted = true;
      }}
      className={playing ? "hero-video is-playing" : "hero-video"}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
    />
  );
}
