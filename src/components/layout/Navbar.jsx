import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { NAV_LINKS, SITE } from "../../config/site";
import CallLink from "../ui/CallLink";
import "./Navbar.css";

// The active link is marked with aria-current="page" only; no extra class.
const noClassName = () => undefined;

// Distance scrolled before the bar turns solid white.
const SCROLL_THRESHOLD = 24;

/** True once the page is scrolled past `threshold` px (rAF-throttled). */
function useScrolledPast(threshold) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > threshold);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    onScroll(); // pages opened mid-scroll (reload, #anchor) start solid
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [threshold]);

  return scrolled;
}

/**
 * Fixed navigation: transparent with white text over each page's hero, then
 * a white bar with navy text once the visitor scrolls. On mobile, opening
 * the menu turns the bar and its dropdown white as well.
 */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolledPast(SCROLL_THRESHOLD);
  const closeMenu = () => setMenuOpen(false);

  const classes = ["nav", scrolled && "is-scrolled", menuOpen && "is-menu-open"].filter(Boolean).join(" ");

  return (
    <header className={classes}>
      <Link className="brand" to="/" onClick={closeMenu}>
        {SITE.brand}
      </Link>

      <nav
        id="site-navigation"
        className={menuOpen ? "navlinks open" : "navlinks"}
        aria-label="Main navigation"
      >
        {NAV_LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} end className={noClassName} onClick={closeMenu}>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="navright">
        <CallLink>{`Call ${SITE.phone.label}`}</CallLink>
      </div>

      <button
        type="button"
        className="menu-button"
        aria-label="Toggle navigation"
        aria-controls="site-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        {menuOpen ? "Close" : "Menu"}
      </button>
    </header>
  );
}
