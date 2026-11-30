// Global styles first, so component styles imported below override them.
import "./styles/index.css";

import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { installFareHarbor } from "./lib/fareharbor";
import { installRoutePrefetch } from "./lib/prefetch";
import { matchRoute } from "./routes";

const container = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

function mount() {
  // Production pages are prerendered (scripts/prerender.mjs): hydrate them.
  // The dev server serves an empty shell: render from scratch.
  if (container.firstElementChild) hydrateRoot(container, app);
  else createRoot(container).render(app);
}

// Load the current page's chunk first (the prerendered HTML already preloads
// it), so hydration doesn't have to wait on it mid-way.
matchRoute(window.location.pathname)
  .load()
  .catch(() => {})
  .then(mount);

installFareHarbor();
installRoutePrefetch(matchRoute);
