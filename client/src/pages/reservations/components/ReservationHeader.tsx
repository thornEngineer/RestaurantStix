import { FaPlus } from "react-icons/fa";

import "./ReservationHeader.scss";
import type { ReservationHeaderProps } from "../../../interfaces/Reservation.interface";

const ReservationHeader = ({ onCreate }: ReservationHeaderProps) => {
  return (
    <header className="reservation_header">
      <div className="reservation_header_info">
        <h1 className="reservation_header_title">Reservations</h1>

        <p className="reservation_header_description">
          Manage restaurant reservations
        </p>
      </div>

      <button className="reservation_header_button" onClick={onCreate}>
        <FaPlus />
        New Reservation
      </button>
    </header>
  );
};

export default ReservationHeader;
