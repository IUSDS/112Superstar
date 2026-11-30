// Gallery page photos, filters and room sub-filters.
//
// Photos live in src/assets/images/gallery/<category>/[<subcategory>/]<name>.webp
// and are described in ./gallery-photos.json (file, alt text, Drive source).
// The folder a photo sits in decides its filter and sub-filter. To add one:
// add a row to gallery-photos.json and run `npm run gallery:import`.

import PHOTO_ROWS from "./gallery-photos.json";

const FILES = import.meta.glob("../assets/images/gallery/**/*.webp", {
  eager: true,
  import: "default",
  query: "?responsive",
});

export const GALLERY_CATEGORIES = [
  { id: "exterior", label: "Exterior" },
  {
    id: "interiors",
    label: "Interiors",
    allLabel: "All interiors",
    subcategoryLabel: "Filter interior photos by room",
    subcategories: [
      { id: "salon", label: "Salon" },
      { id: "kitchen", label: "Kitchen" },
      { id: "master-bedroom", label: "Master Bedroom" },
      { id: "vip", label: "VIP" },
      { id: "queen-guest-room", label: "Queen Guest Room" },
      { id: "twin-king-guest-room", label: "Twin/King Guest Room" },
      { id: "half-bath", label: "Half Bath" },
      { id: "pilothouse", label: "Pilothouse" },
    ],
  },
  { id: "dining", label: "Dining" },
  { id: "watertoys", label: "Water toys" },
];

export const GALLERY_FILTERS = [{ id: "all", label: "All photos" }, ...GALLERY_CATEGORIES];

const PHOTOS = PHOTO_ROWS.map((row) => {
  const image = FILES[`../assets/images/gallery/${row.file}`];
  if (!image) throw new Error(`Gallery photo missing: src/assets/images/gallery/${row.file}`);
  const [category, ...rest] = row.file.split("/");
  const subcategory = rest.length > 1 ? rest[0] : null;
  if (!GALLERY_CATEGORIES.some((c) => c.id === category)) {
    throw new Error(`Unknown gallery category "${category}" for ${row.file}`);
  }
  return { id: row.file, category, subcategory, alt: row.alt, image };
});

// Round-robin across groups so every "load more" batch stays varied.
function interleave(groups) {
  const lists = groups.filter((list) => list.length);
  const out = [];
  for (let i = 0; out.length < lists.reduce((sum, list) => sum + list.length, 0); i++) {
    for (const list of lists) if (i < list.length) out.push(list[i]);
  }
  return out;
}

const groupBy = (photos, key) =>
  Object.values(
    photos.reduce((groups, photo) => {
      (groups[photo[key] ?? ""] ??= []).push(photo);
      return groups;
    }, {})
  );

const VIEWS = new Map();
for (const category of GALLERY_CATEGORIES) {
  const inCategory = PHOTOS.filter((photo) => photo.category === category.id);
  VIEWS.set(category.id, interleave(groupBy(inCategory, "subcategory")));
  for (const sub of category.subcategories ?? []) {
    VIEWS.set(`${category.id}/${sub.id}`, inCategory.filter((photo) => photo.subcategory === sub.id));
  }
}
VIEWS.set("all", interleave(GALLERY_CATEGORIES.map((category) => VIEWS.get(category.id))));

/** Photos for a filter ("all" or a category id) and optional sub-filter. */
export function galleryPhotos(filter = "all", subcategory = null) {
  return VIEWS.get(subcategory ? `${filter}/${subcategory}` : filter) ?? [];
}

export const GALLERY_PHOTO_COUNT = PHOTOS.length;
