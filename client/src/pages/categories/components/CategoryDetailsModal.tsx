import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import type { CategoryDetailsModalProps } from "../../../interfaces/Category.interface";
import "./CategoryDetailsModal.scss";

const CategoryDetailsModal = ({
  isOpen,
  onClose,
  category,
}: CategoryDetailsModalProps) => {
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

  if (!isOpen || !category) return null;

  return (
    <div className="category_details_overlay" onClick={onClose}>
      <div
        className="category_details_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="category_details_header">
          <h2>{category.name}</h2>

          <button
            type="button"
            className="category_details_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="category_details_body">
          {category.image && (
            <div className="category_details_image">
              <img src={category.image} alt={category.name} />
            </div>
          )}

          <div className="category_details_section">
            <h3>Category Information</h3>

            <div className="category_details_info">
              <div>
                <span>Name</span>
                <p>{category.name}</p>
              </div>

              <div>
                <span>Menu Items</span>
                <p>{category._count.menuItems}</p>
              </div>

              <div className="category_details_description">
                <span>Description</span>
                <p>{category.description || "No description"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryDetailsModal;
