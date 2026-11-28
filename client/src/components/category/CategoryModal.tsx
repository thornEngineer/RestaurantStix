import { useEffect } from "react";
import { IoClose } from "react-icons/io5";

import "./CategoryModal.scss";

import CategoryForm from "./CategoryForm";
import type { CategoryModalProps } from "../../interfaces/Category.interface";

const CategoryModal = ({
  isOpen,
  onClose,
  mode,
  category,
  onSuccess,
}: CategoryModalProps) => {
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

  if (!isOpen) return null;

  return (
    <div className="category_modal_overlay" onClick={onClose}>
      <div
        className="category_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="category_modal_header">
          <h2>{mode === "create" ? "New Category" : "Edit Category"}</h2>

          <button
            type="button"
            className="category_modal_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="category_modal_body">
          <CategoryForm
            mode={mode}
            category={category}
            onCancel={onClose}
            onSuccess={onSuccess}
          />
        </div>
      </div>
    </div>
  );
};

export default CategoryModal;
