import { useEffect, useRef } from "react";
import "./Modal.css";

/**
 * Native <dialog> modal: focus trapping, Escape and the backdrop come from
 * the browser. Clicking the backdrop or the × button closes it.
 */
export default function Modal({ open, onClose, className, label, labelledBy, closeLabel, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const handleBackdropClick = (event) => {
    const dialog = ref.current;
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const outside =
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom;
    if (outside) onClose();
  };

  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <button type="button" className="close" aria-label={closeLabel} onClick={onClose}>
        ×
      </button>
      {children}
    </dialog>
  );
}
