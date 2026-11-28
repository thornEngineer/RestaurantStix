import type { CategoryCardProps } from "../../../interfaces/Category.interface";
import "./CategoryCard.scss";

const CategoryCard = ({
  category,
  onEdit,
  onDelete,
  onView,
}: CategoryCardProps) => {
  return (
    <article className="category_card">
      <div className="category_card_icon">
        {category.image ? (
          <img src={category.image} alt={category.name} />
        ) : (
          <div className="category_placeholder">🍽️</div>
        )}
      </div>

      <div className="category_card_content">
        <h3 className="category_card_title" onClick={() => onView(category.id)}>
          {category.name}
        </h3>

        <p className="category_card_description">{category.description}</p>

        <span className="category_card_count">
          {category._count.menuItems} Items
        </span>
      </div>

      <div className="category_card_actions">
        <button className="category_card_edit" onClick={() => onEdit(category)}>
          Edit
        </button>

        <button
          className="category_card_delete"
          onClick={() => onDelete(category)}
        >
          Delete
        </button>
      </div>
    </article>
  );
};

export default CategoryCard;
