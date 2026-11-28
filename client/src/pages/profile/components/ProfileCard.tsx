import { useState } from "react";
import "./ProfileCard.scss";
import type { ProfileCardProps } from "../../../interfaces/MyProfile.interface";

const ProfileCard = ({ user, onEdit }: ProfileCardProps) => {
  const [imageError, setImageError] = useState(false);

  const avatarLetter = user.firstName?.charAt(0).toUpperCase() ?? "?";

  return (
    <div className="profile_card">
      <div className="profile_card_user">
        <div className="profile_card_avatar">
          {user.avatar && !imageError ? (
            <img
              src={user.avatar}
              alt={`${user.firstName} ${user.lastName}`}
              onError={() => setImageError(true)}
            />
          ) : (
            <span>{avatarLetter}</span>
          )}
        </div>

        <div className="profile_card_information">
          <h2>{`${user.firstName} ${user.lastName}`}</h2>

          <p>
            {user.role.charAt(0).toUpperCase() +
              user.role.slice(1).toLowerCase()}
          </p>
        </div>
      </div>

      <button className="profile_card_button" type="button" onClick={onEdit}>
        Edit Profile
      </button>
    </div>
  );
};

export default ProfileCard;
