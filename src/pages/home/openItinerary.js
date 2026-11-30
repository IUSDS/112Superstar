// Expands a sample itinerary card (by its element id) so that links such as
// "#southbound-itinerary" land on the open day-by-day plan.
export function openItinerary(id) {
  if (!id) return;
  const details = document.getElementById(id)?.querySelector("details.itinerary-accordion");
  if (details) details.open = true;
}
