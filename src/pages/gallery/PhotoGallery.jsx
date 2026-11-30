import { useState } from "react";
import Arrow from "../../components/ui/Arrow";
import Img from "../../components/ui/Img";
import Lightbox from "../../components/ui/Lightbox";
import { GALLERY_CATEGORIES, GALLERY_FILTERS, galleryPhotos } from "../../data/gallery";
import "./PhotoGallery.css";

const PAGE_SIZE = 12;

/**
 * Filterable photo grid. Categories with rooms (Interiors) reveal a second
 * row of sub-filters. Photos load 12 at a time; only shown photos are in the
 * DOM, so the page stays light however large the gallery grows.
 */
export default function PhotoGallery() {
  const [filter, setFilter] = useState("all");
  const [subcategory, setSubcategory] = useState(null);
  const [shown, setShown] = useState(PAGE_SIZE);
  const [activePhoto, setActivePhoto] = useState(null);

  const category = GALLERY_CATEGORIES.find((c) => c.id === filter);
  const subcategories = category?.subcategories ?? [];
  const matching = galleryPhotos(filter, subcategory);
  const visible = matching.slice(0, shown);

  const chooseFilter = (id) => {
    setFilter(id);
    setSubcategory(null);
    setShown(PAGE_SIZE);
  };

  const chooseSubcategory = (id) => {
    setSubcategory(id);
    setShown(PAGE_SIZE);
  };

  return (
    <section className="section" id="photo-gallery">
      <div className="gallery-filter-row">
        <div className="filters" role="group" aria-label="Filter yacht photos">
          {GALLERY_FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={filter === option.id}
              onClick={() => chooseFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p id="photo-count" aria-live="polite">
          {`Showing ${visible.length} of ${matching.length} ${matching.length === 1 ? "photo" : "photos"}`}
        </p>
      </div>

      {subcategories.length > 0 && (
        <div className="subfilters" role="group" aria-label={category.subcategoryLabel}>
          <button type="button" aria-pressed={subcategory === null} onClick={() => chooseSubcategory(null)}>
            {category.allLabel}
          </button>
          {subcategories.map((sub) => (
            <button
              key={sub.id}
              type="button"
              aria-pressed={subcategory === sub.id}
              onClick={() => chooseSubcategory(sub.id)}
            >
              {sub.label}
            </button>
          ))}
        </div>
      )}

      <div className="photo-grid">
        {visible.map((photo) => (
          <button
            key={photo.id}
            type="button"
            className="grid-photo"
            aria-label={`View photo: ${photo.alt}`}
            onClick={() => setActivePhoto({ image: photo.image, alt: photo.alt, caption: photo.alt })}
          >
            <Img image={photo.image} alt={photo.alt} sizes="(max-width: 760px) 50vw, 30vw" />
            <span className="photo-expand" aria-hidden="true">
              <Arrow />
            </span>
          </button>
        ))}
      </div>

      {matching.length > shown && (
        <div className="load-more-wrap">
          <button
            type="button"
            className="button"
            id="load-photos"
            onClick={() => setShown((count) => count + PAGE_SIZE)}
          >
            Load more photos
            <Arrow />
          </button>
        </div>
      )}

      <Lightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </section>
  );
}
