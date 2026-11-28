import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./EmployeePagination.scss";
import type { EmployeePaginationProps } from "../../../interfaces/Employee.interface";

const EmployeePagination = ({
  page,
  totalPages,
  onPageChange,
}: EmployeePaginationProps) => {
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
    <nav className="employee_pagination">
      <button
        type="button"
        className="employee_pagination_button employee_pagination_arrow"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous page"
      >
        <FaChevronLeft />
      </button>

      <div className="employee_pagination_pages">
        {getPages().map((item, index) =>
          item === "..." ? (
            <span
              key={`ellipsis-${index}`}
              className="employee_pagination_ellipsis"
            >
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              className={`employee_pagination_button ${
                page === item ? "active" : ""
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
        className="employee_pagination_button employee_pagination_arrow"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next page"
      >
        <FaChevronRight />
      </button>
    </nav>
  );
};

export default EmployeePagination;
