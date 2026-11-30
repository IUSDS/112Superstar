// FareHarbor booking popups ("lightframe").
//
// FareHarbor's embed API turns every link to fareharbor.com/embeds/book/...
// into a popup through one delegated click listener on `document`, so plain
// <a href={BOOKING.fullDay}> links work, including ones React renders later.
//
// For PageSpeed/Lighthouse, the third-party script is not loaded with the
// page. It loads on the visitor's first interaction (or as soon as they
// hover/focus a booking link). A booking click that beats the script is held,
// the script is loaded, and the click is replayed, so the popup still opens.
// If FareHarbor can't load at all, the visitor goes to the booking page.

const FAREHARBOR_API = "https://fareharbor.com/embeds/api/v1/?autolightframe=yes";
const BOOKING_URL = /^https:\/\/fareharbor\.com\/embeds\/book\//i;
const INTENT_EVENTS = ["pointerdown", "touchstart", "keydown", "scroll", "wheel"];
const PASSIVE = { passive: true };

let pending = null;

function loadFareHarbor() {
  if (window.FH) return Promise.resolve(window.FH);
  if (!pending) {
    pending = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = FAREHARBOR_API;
      script.async = true;
      script.onload = () => (window.FH ? resolve(window.FH) : reject(new Error("FareHarbor API unavailable")));
      script.onerror = () => {
        pending = null;
        script.remove();
        reject(new Error("FareHarbor API failed to load"));
      };
      document.head.appendChild(script);
    });
  }
  return pending;
}

function bookingLinkFor(event) {
  const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
  return link && BOOKING_URL.test(link.href) ? link : null;
}

export function installFareHarbor() {
  if (window.__fareHarborInstalled) return;
  window.__fareHarborInstalled = true;

  const warmUp = () => {
    INTENT_EVENTS.forEach((type) => window.removeEventListener(type, warmUp, PASSIVE));
    loadFareHarbor().catch(() => {});
  };
  INTENT_EVENTS.forEach((type) => window.addEventListener(type, warmUp, PASSIVE));

  const warmUpOnBookingLink = (event) => {
    if (bookingLinkFor(event)) warmUp();
  };
  document.addEventListener("pointerover", warmUpOnBookingLink, PASSIVE);
  document.addEventListener("focusin", warmUpOnBookingLink);

  // Registered before FareHarbor's own listener, so it only acts while the
  // script is still missing; afterwards FareHarbor handles every click.
  document.addEventListener(
    "click",
    (event) => {
      if (window.FH || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = bookingLinkFor(event);
      if (!link) return;

      event.preventDefault();
      loadFareHarbor().then(
        () => link.click(),
        () => window.location.assign(link.href)
      );
    },
    true
  );
}
