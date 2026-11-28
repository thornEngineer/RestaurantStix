import type { TableCardProps } from "../../../interfaces/Table.interface";
import "./TableCard.scss";
import TableStatus from "./TableStatus";

const formatLocation = (location: string) => {
  return location
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const TableCard = ({ table, onEdit, onDelete, onView }: TableCardProps) => {
  return (
    <article className="table_card">
      <div className="table_card_image">
        {table.image ? (
          <>
            <img
              src={table.image}
              alt={`Table ${table.number}`}
              className="table_card_image_preview"
            />

            <span
              className="table_card_number"
              onClick={() => onView(table.id)}
            >
              #{table.number}
            </span>
          </>
        ) : (
          <div className="table_card_image_placeholder">
            <span className="table_card_number">#{table.number}</span>

            <span className="table_card_placeholder_icon">🪑</span>

            <span className="table_card_placeholder_text">No image</span>
          </div>
        )}
      </div>

      <div className="table_card_content">
        <span className="table_card_seats">{table.capacity} Seats</span>

        <span className="table_card_area">
          {formatLocation(table.location)}
        </span>

        <div className="table_card_footer">
          <TableStatus status={table.restaurantStatusTable} />
        </div>
      </div>

      <div className="table_card_actions">
        <button
          type="button"
          className="table_card_edit"
          onClick={() => onEdit(table)}
        >
          Edit
        </button>

        <button
          type="button"
          className="table_card_delete"
          onClick={() => onDelete(table)}
        >
          Delete
        </button>
      </div>
    </article>
  );
};

export default TableCard;
