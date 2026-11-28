import { FaUser, FaCog, FaKey } from "react-icons/fa";
import "./ProfileMenu.scss";
import ProfileItem from "./ProfileItem";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { useEffect } from "react";
import { getCurrentUser } from "../../store/users/userThunk";

const ProfileMenu = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.users.user);
  const authUser = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    if (authUser?.id && user?.id !== authUser.id) {
      dispatch(getCurrentUser());
    }
  }, [authUser?.id, user?.id, dispatch]);

  if (!user) {
    return null;
  }
  return (
    <div className="profile_menu">
      <div className="profile_menu_header">
        <div className="profile_menu_avatar">
          {user.avatar ? (
            <img src={user.avatar} alt={`${user.firstName} ${user.lastName}`} />
          ) : (
            <span>{user.firstName.charAt(0).toUpperCase()}</span>
          )}
        </div>

        <div className="profile_menu_info">
          <h3>{`${user.firstName} ${user.lastName}`}</h3>
          <span>
            {user.role.charAt(0).toUpperCase() +
              user.role.slice(1).toLowerCase()}
          </span>
        </div>
      </div>

      <div className="profile_menu_items">
        <ProfileItem
          icon={<FaUser />}
          title="My Profile"
          onClick={() => navigate("/dashboard/profile")}
        />

        <ProfileItem
          icon={<FaCog />}
          title="Settings"
          onClick={() => navigate("/dashboard/settings")}
        />

        <ProfileItem
          icon={<FaKey />}
          title="Change Password"
          onClick={() => navigate("/dashboard/change-password")}
        />
      </div>
    </div>
  );
};

export default ProfileMenu;
