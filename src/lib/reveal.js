// Scroll-reveal support shared by every <Reveal> element.
//
// One IntersectionObserver serves the whole page. Elements start visible in
// the server-rendered HTML; once React hydrates, `.motion` is added to <html>
// so off-screen blocks fade up as they scroll into view.

const callbacks = new WeakMap();
let observer = null;

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          callbacks.get(entry.target)?.();
          callbacks.delete(entry.target);
        }
      },
      { threshold: 0.08 }
    );
  }
  return observer;
}

export function observeReveal(element, onVisible) {
  if (!element) return undefined;
  if (typeof IntersectionObserver === "undefined") {
    onVisible();
    return undefined;
  }
  callbacks.set(element, onVisible);
  getObserver().observe(element);
  return () => {
    callbacks.delete(element);
    observer?.unobserve(element);
  };
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function enableRevealMotion() {
  if (!prefersReducedMotion()) document.documentElement.classList.add("motion");
}
