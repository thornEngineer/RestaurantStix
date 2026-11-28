import CategoryCard from "./CategoryCard";
import "./CategoriesGrid.scss";

import { FaSearch } from "react-icons/fa";
import type { CategoriesGridProps } from "../../../interfaces/Category.interface";

const CategoriesGrid = ({
  categories,
  onEdit,
  onDelete,
  onView,
}: CategoriesGridProps) => {
  return (
    <section className="categories_grid">
      {categories.length > 0 ? (
        categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
          />
        ))
      ) : (
        <div className="categories_grid_empty">
          <FaSearch className="categories_grid_empty_icon" />

          <h3>No categories found</h3>

          <p>Try changing your search</p>
        </div>
      )}
    </section>
  );
};

export default CategoriesGrid;
