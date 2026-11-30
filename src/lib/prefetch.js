// Prefetches a page's code chunk as soon as the visitor shows intent to open
// it (hovering, focusing or touching an internal link), so client-side
// navigation feels instant without loading every page up front.

export function installRoutePrefetch(matchRoute) {
  const prefetch = (event) => {
    const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!link) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    matchRoute(url.pathname).load().catch(() => {});
  };

  document.addEventListener("pointerover", prefetch, { passive: true });
  document.addEventListener("touchstart", prefetch, { passive: true });
  document.addEventListener("focusin", prefetch);
}
