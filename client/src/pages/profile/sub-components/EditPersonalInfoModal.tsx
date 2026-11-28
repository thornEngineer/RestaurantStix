import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import ProfileForm from "./ProfileForm";
import "./EditPersonalInfoModal.scss";
import type { EditPersonalInfoModalProps } from "../../../interfaces/MyProfile.interface";

const EditPersonalInfoModal = ({
  isOpen,
  onClose,
}: EditPersonalInfoModalProps) => {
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
    <div className="edit_personal_info_modal_overlay" onClick={onClose}>
      <div
        className="edit_personal_info_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="edit_personal_info_modal_header">
          <h2>Edit Personal Information</h2>

          <button
            type="button"
            className="edit_personal_info_modal_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="edit_personal_info_modal_body">
          <ProfileForm mode="personal" onCancel={onClose} />
        </div>
      </div>
    </div>
  );
};

export default EditPersonalInfoModal;
