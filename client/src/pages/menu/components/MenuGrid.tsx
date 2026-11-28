import { FaSearch } from "react-icons/fa";
import MenuCard from "./MenuCard";
import "./MenuGrid.scss";
import type { MenuGridProps } from "../../../interfaces/Menu.interface";

const MenuGrid = ({ dishes, onEdit, onDelete, onView }: MenuGridProps) => {
  return (
    <section className="menu_grid">
      {dishes.length > 0 ? (
        dishes.map((dish) => (
          <MenuCard
            key={dish.id}
            dish={dish}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
          />
        ))
      ) : (
        <div className="menu_grid_empty">
          <FaSearch className="menu_grid_empty_icon" />

          <h3>No dishes found</h3>

          <p>Try changing your search or filters</p>
        </div>
      )}
    </section>
  );
};

export default MenuGrid;
