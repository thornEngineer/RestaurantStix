import type { MenuCardProps } from "../../../interfaces/Menu.interface";
import { useAppSelector } from "../../../store/store";
import "./MenuCard.scss";
import MenuStatus from "./MenuStatus";

const MenuCard = ({ dish, onEdit, onDelete, onView }: MenuCardProps) => {
  const categories = useAppSelector((state) => state.categories.categories);

  const category = categories.find(
    (category) => category.id === dish.categoryId,
  );
  return (
    <article className="menu_card">
      <div className="menu_card_image">
        {dish.image ? (
          <img src={dish.image} alt={dish.name} />
        ) : (
          <div className="menu_card_image_placeholder">🍽️</div>
        )}
      </div>

      <div className="menu_card_content">
        <h3 className="menu_card_title" onClick={() => onView(dish.id)}>
          {dish.name}
        </h3>

        <span className="menu_card_category">
          {category?.name ?? "Unknown category"}
        </span>

        <p className="menu_card_description">
          {dish.description ?? "No description"}
        </p>

        <div className="menu_card_footer">
          <strong className="menu_card_price">
            ${Number(dish.price).toFixed(2)}
          </strong>

          <MenuStatus status={dish.status} />
        </div>
      </div>

      <div className="menu_card_actions">
        <button className="menu_card_edit" onClick={() => onEdit(dish)}>
          Edit
        </button>

        <button className="menu_card_delete" onClick={() => onDelete(dish)}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default MenuCard;
