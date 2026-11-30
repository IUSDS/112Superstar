import { useEffect, useRef, useState } from "react";
import { observeReveal } from "../../lib/reveal";

/**
 * Fades its content up when it first scrolls into view.
 * Renders any element via `as` (div by default).
 */
export default function Reveal({ as: Tag = "div", className, children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => observeReveal(ref.current, () => setVisible(true)), []);

  const classes = ["reveal", className, visible && "visible"].filter(Boolean).join(" ");

  return (
    <Tag ref={ref} className={classes} {...rest}>
      {children}
    </Tag>
  );
}
