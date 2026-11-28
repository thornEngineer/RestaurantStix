import type { ProfileItemProps } from "../../interfaces/MyProfile.interface";
import "./ProfileItem.scss";

const ProfileItem = ({ icon, title, onClick }: ProfileItemProps) => {
  return (
    <button type="button" className="profile_item" onClick={onClick}>
      <span className="profile_item_icon">{icon}</span>

      <span className="profile_item_title">{title}</span>
    </button>
  );
};

export default ProfileItem;
