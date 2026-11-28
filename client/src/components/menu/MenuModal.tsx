import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import MenuForm from "./MenuForm";
import "./MenuModal.scss";
import type { MenuModalProps } from "../../interfaces/Menu.interface";

const MenuModal = ({
  isOpen,
  onClose,
  onSuccess,
  mode,
  dish,
}: MenuModalProps) => {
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
    <div className="menu_modal_overlay" onClick={onClose}>
      <div className="menu_modal" onClick={(event) => event.stopPropagation()}>
        <div className="menu_modal_header">
          <h2>{mode === "create" ? "New Dish" : "Edit Dish"}</h2>

          <button type="button" className="menu_modal_close" onClick={onClose}>
            <IoClose size={22} />
          </button>
        </div>

        <div className="menu_modal_body">
          <MenuForm
            mode={mode}
            dish={dish}
            onCancel={onClose}
            onSuccess={onSuccess}
          />
        </div>
      </div>
    </div>
  );
};

export default MenuModal;
