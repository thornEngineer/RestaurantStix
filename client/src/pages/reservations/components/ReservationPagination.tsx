import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import "./ReservationPagination.scss";
import type { ReservationPaginationProps } from "../../../interfaces/Reservation.interface";

const ReservationPagination = ({
  page,
  totalPages,
  onPageChange,
}: ReservationPaginationProps) => {
  if (totalPages <= 1) {
    return null;
  }

  const getPages = () => {
    const pages: (number | "...")[] = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }

      return pages;
    }

    pages.push(1);

    if (page > 3) {
      pages.push("...");
    }

    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (page < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);

    return pages;
  };

  return (
    <div className="reservation_pagination">
      <button
        type="button"
        className="reservation_pagination_button"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous page"
      >
        <FiChevronLeft />
      </button>

      <div className="reservation_pagination_pages">
        {getPages().map((item, index) =>
          item === "..." ? (
            <span key={`dots-${index}`} className="reservation_pagination_dots">
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              className={`reservation_pagination_page ${
                item === page ? "active" : ""
              }`}
              onClick={() => onPageChange(item)}
            >
              {item}
            </button>
          ),
        )}
      </div>

      <button
        type="button"
        className="reservation_pagination_button"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next page"
      >
        <FiChevronRight />
      </button>

      <span className="reservation_pagination_info">
        Page {page} of {totalPages}
      </span>
    </div>
  );
};

export default ReservationPagination;
