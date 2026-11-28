import type { ReservationTableProps } from "../../../interfaces/Reservation.interface";
import ReservationRow from "./ReservationRow";
import "./ReservationTable.scss";

const ReservationTable = ({
  reservations,
  onEdit,
  onDelete,
  onView,
}: ReservationTableProps) => {
  return (
    <div className="reservation_table_wrapper">
      <section className="reservation_table">
        <div className="reservation_table_header">
          <span>Guest</span>
          <span>Phone</span>
          <span>Table</span>
          <span>Date</span>
          <span>Time</span>
          <span>Status</span>
          <span>Actions</span>
        </div>

        <div className="reservation_table_body">
          {reservations.length > 0 ? (
            reservations.map((reservation) => (
              <ReservationRow
                key={reservation.id}
                reservation={reservation}
                onEdit={onEdit}
                onDelete={onDelete}
                onView={onView}
              />
            ))
          ) : (
            <div className="reservation_table_empty">
              <span className="reservation_table_empty_icon">🔎</span>

              <h3>No reservations found</h3>

              <p>Try changing your search or filters</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ReservationTable;
