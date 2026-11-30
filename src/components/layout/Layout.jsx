import { useEffect } from "react";
import { enableRevealMotion } from "../../lib/reveal";
import PageSeo from "../../seo/PageSeo";
import Footer from "./Footer";
import Navbar from "./Navbar";
import ScrollManager from "./ScrollManager";

/** Page chrome shared by every route. `route` comes from src/routes.js. */
export default function Layout({ route, children }) {
  useEffect(enableRevealMotion, []);

  return (
    <>
      <PageSeo meta={route.meta} />
      <ScrollManager />
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
