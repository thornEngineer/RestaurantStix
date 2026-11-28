import { useEffect } from "react";
import { IoClose } from "react-icons/io5";
import ProfileForm from "./ProfileForm";
import "./EditProfileModal.scss";
import type { EditProfileModalProps } from "../../../interfaces/MyProfile.interface";

const EditProfileModal = ({ isOpen, onClose }: EditProfileModalProps) => {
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
    <div className="edit_profile_modal_overlay" onClick={onClose}>
      <div
        className="edit_profile_modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="edit_profile_modal_header">
          <h2>Edit Profile</h2>

          <button
            type="button"
            className="edit_profile_modal_close"
            onClick={onClose}
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="edit_profile_modal_body">
          <ProfileForm mode="profile" onCancel={onClose} />
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;
