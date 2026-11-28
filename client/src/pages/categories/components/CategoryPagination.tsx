import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./CategoryPagination.scss";
import type { CategoryPaginationProps } from "../../../interfaces/Category.interface";

const CategoryPagination = ({
  page,
  totalPages,
  onPageChange,
}: CategoryPaginationProps) => {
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
    <nav className="category_pagination">
      <button
        type="button"
        className="category_pagination_button category_pagination_arrow"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous page"
      >
        <FaChevronLeft />
      </button>

      <div className="category_pagination_pages">
        {getPages().map((item, index) =>
          item === "..." ? (
            <span
              key={`ellipsis-${index}`}
              className="category_pagination_ellipsis"
            >
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              className={`category_pagination_button ${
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
        className="category_pagination_button category_pagination_arrow"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next page"
      >
        <FaChevronRight />
      </button>
    </nav>
  );
};

export default CategoryPagination;
