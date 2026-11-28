import { useEffect } from "react";
import "./ReservationModal.scss";
import type { ReservationModalProps } from "../../interfaces/Reservation.interface";
import ReservationForm from "./ReservationForm";
import { IoClose } from "react-icons/io5";

const ReservationModal = ({
  isOpen,
  onClose,
  mode,
  reservation,
}: ReservationModalProps) => {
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
    <div className="reservation_modal_overlay" onClick={onClose}>
      <div
        className="reservation_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="reservation_modal_header">
          <h2>{mode === "create" ? "New Reservation" : "Edit Reservation"}</h2>

          <button
            type="button"
            className="reservation_modal_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="reservation_modal_body">
          <ReservationForm
            mode={mode}
            reservation={reservation}
            onCancel={onClose}
          />
        </div>
      </div>
    </div>
  );
};

export default ReservationModal;
