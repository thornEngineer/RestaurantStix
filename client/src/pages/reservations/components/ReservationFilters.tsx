import type {
  ReservationFilter,
  ReservationFiltersProps,
} from "../../../interfaces/Reservation.interface";
import { ReservationStatus } from "../../../store/reservations/enum/ReservationStatus";
import "./ReservationFilters.scss";

const ReservationFilters = ({
  filter,
  onFilterChange,
}: ReservationFiltersProps) => {
  const filters: ReservationFilter[] = [
    "All",
    ReservationStatus.PENDING,
    ReservationStatus.CONFIRMED,
    ReservationStatus.COMPLETED,
    ReservationStatus.CANCELLED,
  ];

  return (
    <section className="reservation_filters">
      {filters.map((item) => (
        <button
          key={item}
          type="button"
          className={`reservation_filters_button ${
            filter === item ? "active" : ""
          }`}
          onClick={() => onFilterChange(item)}
        >
          {item.charAt(0).toUpperCase() + item.slice(1).toLowerCase()}
        </button>
      ))}
    </section>
  );
};

export default ReservationFilters;
