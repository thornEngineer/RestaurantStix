import ReservationActions from "../../../components/reservation/ReservationActions";
import ReservationStatus from "./ReservationStatus";
import "./ReservationRow.scss";
import type { ReservationRowProps } from "../../../interfaces/Reservation.interface";
import { useAppSelector } from "../../../store/store";
import { formatDate } from "../../../utils/formatDate";
import { formatTime } from "../../../utils/formatTime";

const ReservationRow = ({
  reservation,
  onEdit,
  onDelete,
  onView,
}: ReservationRowProps) => {
  const dateFormat = useAppSelector(
    (state) => state.settings.preferences.dateFormat,
  );

  const timeFormat = useAppSelector(
    (state) => state.settings.preferences.timeFormat,
  );

  const date = formatDate(reservation.reservationDate, dateFormat);

  const time = formatTime(reservation.reservationDate, timeFormat);

  return (
    <div className="reservation_row">
      <div
        className="reservation_row_guest"
        onClick={() => onView(reservation.id)}
      >
        <h3>{reservation.customerName}</h3>

        <span>{reservation.guests} Guests</span>
      </div>

      <span data-label="Phone">{reservation.phone}</span>

      <span data-label="Table">
        {reservation.restaurantTable
          ? `Table #${reservation.restaurantTable.number}`
          : "—"}
      </span>

      <span data-label="Date">{date}</span>

      <span data-label="Time">{time}</span>

      <ReservationStatus status={reservation.reservationStatus} />

      <ReservationActions
        reservation={reservation}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  );
};

export default ReservationRow;
