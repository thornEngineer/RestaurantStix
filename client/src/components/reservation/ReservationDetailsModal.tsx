import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import type { ReservationDetailsModalProps } from "../../interfaces/Reservation.interface";
import "./ReservationDetailsModal.scss";

const ReservationDetailsModal = ({
  isOpen,
  onClose,
  reservation,
}: ReservationDetailsModalProps) => {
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

  if (!isOpen || !reservation) return null;

  const reservationDate = new Date(reservation.reservationDate);

  return (
    <div className="reservation_details_overlay" onClick={onClose}>
      <div
        className="reservation_details_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="reservation_details_header">
          <h2>Reservation Details</h2>

          <button
            type="button"
            className="reservation_details_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="reservation_details_body">
          <div className="reservation_details_section">
            <h3>Customer</h3>

            <div className="reservation_details_info">
              <div>
                <span>Name</span>
                <p>{reservation.customerName}</p>
              </div>

              <div>
                <span>Phone</span>
                <p>{reservation.phone}</p>
              </div>

              <div>
                <span>Guests</span>
                <p>{reservation.guests}</p>
              </div>
            </div>
          </div>

          <div className="reservation_details_section">
            <h3>Reservation Information</h3>

            <div className="reservation_details_info">
              <div>
                <span>Date</span>
                <p>{reservationDate.toLocaleDateString()}</p>
              </div>

              <div>
                <span>Time</span>
                <p>
                  {reservationDate.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>

              <div>
                <span>Status</span>
                <p>{reservation.reservationStatus}</p>
              </div>

              <div>
                <span>Table</span>
                <p>Table #{reservation.restaurantTable.number}</p>
              </div>
            </div>
          </div>

          <div className="reservation_details_section">
            <h3>Table Information</h3>

            <div className="reservation_details_info">
              <div>
                <span>Table Number</span>
                <p>#{reservation.restaurantTable.number}</p>
              </div>

              <div>
                <span>Capacity</span>
                <p>{reservation.restaurantTable.capacity} guests</p>
              </div>

              <div>
                <span>Table Status</span>
                <p>{reservation.restaurantTable.restaurantStatusTable}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationDetailsModal;
