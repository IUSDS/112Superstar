import { Link } from "react-router-dom";
import Arrow from "./Arrow";

/**
 * Call-to-action link with the trailing arrow.
 * Internal paths ("/pricing") use client-side routing; everything else
 * (#anchors, tel:, FareHarbor booking URLs) renders a plain <a>.
 */
export default function CtaLink({ href, className = "button", children, ...rest }) {
  const content = (
    <>
      {children}
      <Arrow />
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={className} {...rest}>
      {content}
    </a>
  );
}
