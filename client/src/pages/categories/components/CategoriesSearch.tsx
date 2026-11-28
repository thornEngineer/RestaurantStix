import { FaSearch } from "react-icons/fa";
import "./CategoriesSearch.scss";
import type { CategoriesSearchProps } from "../../../interfaces/Category.interface";

const CategoriesSearch = ({
  search,
  onSearchChange,
}: CategoriesSearchProps) => {
  return (
    <section className="categories_search">
      <FaSearch className="categories_search_icon" />

      <input
        className="categories_search_input"
        type="text"
        placeholder="Search categories..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </section>
  );
};

export default CategoriesSearch;
