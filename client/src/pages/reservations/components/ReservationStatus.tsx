import type { ReservationStatusProps } from "../../../interfaces/Reservation.interface";
import "./ReservationStatus.scss";

const ReservationStatus = ({ status }: ReservationStatusProps) => {
  return (
    <span className={`reservation_status ${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()}
    </span>
  );
};

export default ReservationStatus;
