import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import type { DishDetailsModalProps } from "../../interfaces/Menu.interface";
import "./DishDetailsModal.scss";

const DishDetailsModal = ({ isOpen, onClose, dish }: DishDetailsModalProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen || !dish) return null;

  return (
    <div className="dish_details_overlay" onClick={onClose}>
      <div
        className="dish_details_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="dish_details_header">
          <h2>{dish.name}</h2>

          <button
            type="button"
            className="dish_details_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="dish_details_body">
          {dish.image && (
            <div className="dish_details_image">
              <img src={dish.image} alt={dish.name} />
            </div>
          )}

          <div className="dish_details_section">
            <h3>Dish Information</h3>

            <div className="dish_details_info">
              <div>
                <span>Name</span>
                <p>{dish.name}</p>
              </div>

              <div>
                <span>Category</span>
                <p>{dish.category.name}</p>
              </div>

              <div>
                <span>Price</span>
                <p>${Number(dish.price).toFixed(2)}</p>
              </div>

              <div>
                <span>Status</span>
                <p>{dish.status}</p>
              </div>

              <div className="dish_details_description">
                <span>Description</span>
                <p>{dish.description || "No description"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishDetailsModal;
