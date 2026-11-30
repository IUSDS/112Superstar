import Img from "./Img";
import Modal from "./Modal";

/**
 * Full-size photo viewer. Pass `photo` ({ image, alt, caption }) to open it,
 * `null` to close.
 */
export default function Lightbox({ photo, onClose }) {
  return (
    <Modal
      open={Boolean(photo)}
      onClose={onClose}
      className="lightbox"
      label="Yacht photo viewer"
      closeLabel="Close photo"
    >
      {photo && (
        <Img
          image={photo.image}
          alt={photo.alt}
          sizes="(max-width: 1182px) calc(100vw - 32px), 1150px"
          priority
        />
      )}
      <p>{photo?.caption}</p>
    </Modal>
  );
}
