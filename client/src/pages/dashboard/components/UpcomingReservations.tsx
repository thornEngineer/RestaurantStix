import { useNavigate } from "react-router-dom";
import "./UpcomingReservations.scss";
import { useAppSelector } from "../../../store/store";
import { ReservationStatus } from "../../../store/reservations/enum/ReservationStatus";

const UpcomingReservations = () => {
  const navigate = useNavigate();

  const reservations = useAppSelector(
    (state) => state.reservations.reservations,
  );

  const now = new Date();

  const upcomingReservations = reservations
    .filter(
      (reservation) =>
        (reservation.reservationStatus === ReservationStatus.PENDING ||
          reservation.reservationStatus === ReservationStatus.CONFIRMED) &&
        new Date(reservation.reservationDate) >= now,
    )
    .sort(
      (a, b) =>
        new Date(a.reservationDate).getTime() -
        new Date(b.reservationDate).getTime(),
    )
    .slice(0, 5);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
    });
  };

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  return (
    <section className="upcoming_reservations">
      <div className="upcoming_reservations_header">
        <h2 className="upcoming_reservations_title">Upcoming Reservations</h2>

        <button
          type="button"
          className="upcoming_reservations_button"
          onClick={() => navigate("/dashboard/reservations")}
        >
          View All
        </button>
      </div>

      <div className="upcoming_reservations_list">
        {upcomingReservations.length > 0 ? (
          upcomingReservations.map((reservation) => (
            <div className="upcoming_reservations_item" key={reservation.id}>
              <div className="upcoming_reservations_info">
                <h3 className="upcoming_reservations_name">
                  {reservation.customerName}
                </h3>

                <span className="upcoming_reservations_phone">
                  {reservation.phone}
                </span>
              </div>

              <div className="upcoming_reservations_details">
                <span>{formatDate(reservation.reservationDate)}</span>

                <span>{formatTime(reservation.reservationDate)}</span>

                <span>Table #{reservation.restaurantTable.number}</span>

                <span>{reservation.guests} Guests</span>
              </div>
            </div>
          ))
        ) : (
          <div className="upcoming_reservations_empty">
            No upcoming reservations
          </div>
        )}
      </div>
    </section>
  );
};

export default UpcomingReservations;
