import { useEffect, useRef } from "react";
import { applyHead } from "./head";

/**
 * Keeps <head> in sync in the browser. The first page load already carries
 * the right tags (and JSON-LD) in its prerendered HTML; later client-side
 * navigations update them.
 */
export default function PageSeo({ meta }) {
  const firstRender = useRef(true);

  useEffect(() => {
    applyHead(meta, { isNavigation: !firstRender.current });
    firstRender.current = false;
  }, [meta]);

  return null;
}
