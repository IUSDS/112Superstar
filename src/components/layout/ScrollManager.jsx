import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Scroll behaviour for client-side navigation: new pages start at the top
 * (or at their #hash target). Same-page #anchors are left to the browser.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
