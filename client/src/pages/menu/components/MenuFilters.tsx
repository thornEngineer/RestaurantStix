import type { MenuFiltersProps } from "../../../interfaces/Menu.interface";
import "./MenuFilters.scss";

const MenuFilters = ({
  categories,
  filter,
  onFilterChange,
}: MenuFiltersProps) => {
  return (
    <section className="menu_filters">
      <button
        type="button"
        className={`menu_filters_button ${filter === "All" ? "active" : ""}`}
        onClick={() => onFilterChange("All")}
      >
        All
      </button>

      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={`menu_filters_button ${
            filter === category.id ? "active" : ""
          }`}
          onClick={() => onFilterChange(category.id)}
        >
          {category.name}
        </button>
      ))}
    </section>
  );
};

export default MenuFilters;
