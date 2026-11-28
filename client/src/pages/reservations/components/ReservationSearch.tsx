import { FaSearch } from "react-icons/fa";
import "./ReservationSearch.scss";
import type { ReservationSearchProps } from "../../../interfaces/Reservation.interface";

const ReservationSearch = ({
  search,
  onSearchChange,
}: ReservationSearchProps) => {
  return (
    <section className="reservation_search">
      <FaSearch className="reservation_search_icon" />

      <input
        className="reservation_search_input"
        type="text"
        placeholder="Search reservations..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </section>
  );
};

export default ReservationSearch;
