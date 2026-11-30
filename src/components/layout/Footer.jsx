import { Link, useLocation } from "react-router-dom";
import { SITE } from "../../config/site";
import "./Footer.css";

export default function Footer() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link className="brand" to="/">
            {SITE.brand}
          </Link>
          <p>{SITE.tagline}</p>
        </div>

        <div className="footer-links">
          <div>
            {onHome ? <a href="#yacht">Explore the yacht</a> : <Link to="/gallery">Explore the yacht</Link>}
            <Link to="/full-day-experience">Full-day charters</Link>
            <Link to="/pricing">Charter pricing</Link>
          </div>
          <div>
            <a href={SITE.phone.href}>{SITE.phone.label}</a>
            <a href={SITE.email.href}>{SITE.email.label}</a>
            <span>{SITE.location}</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {__BUILD_YEAR__} Superstar · Kokomo Yachts</span>
        <span>
          Website &amp; marketing by{" "}
          <a href={SITE.agency.url} target="_blank" rel="noopener">
            {SITE.agency.name}
          </a>
        </span>
      </div>
    </footer>
  );
}
