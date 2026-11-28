import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import "./DeleteReservationModal.scss";
import type { DeleteReservationModalProps } from "../../interfaces/Reservation.interface";

const DeleteReservationModal = ({
  isOpen,
  onClose,
  onConfirm,
  guestName,
  reservation,
}: DeleteReservationModalProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;
  return (
    <div className="delete_reservation_overlay" onClick={onClose}>
      <div
        className="delete_reservation_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="delete_reservation_header">
          <h2>Delete Reservation</h2>

          <button
            type="button"
            className="delete_reservation_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="delete_reservation_body">
          <p>Are you sure you want to delete reservation for</p>

          <div className="delete_reservation_name">{guestName}</div>

          <span className="delete_reservation_warning">
            This action cannot be undone.
          </span>

          <div className="delete_reservation_buttons">
            <button
              type="button"
              className="delete_reservation_cancel"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="button"
              className="delete_reservation_delete"
              onClick={() => {
                if (reservation) {
                  onConfirm(reservation);
                }
              }}
            >
              Delete Reservation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteReservationModal;
