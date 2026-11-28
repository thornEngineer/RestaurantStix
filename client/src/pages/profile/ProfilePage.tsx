import { useEffect, useState } from "react";
import AccountInformation from "./components/AccountInformation";
import PersonalInformation from "./components/PersonalInformation";
import ProfileCard from "./components/ProfileCard";
import "./ProfilePage.scss";
import EditProfileModal from "./sub-components/EditProfileModal";
import EditPersonalInfoModal from "./sub-components/EditPersonalInfoModal";
import EditAccountModal from "./sub-components/EditAccountModal";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { getCurrentUser } from "../../store/users/userThunk";

const ProfilePage = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isPersonalOpen, setIsPersonalOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const dispatch = useAppDispatch();

  const authUser = useAppSelector((state) => state.auth.user);
  const user = useAppSelector((state) => state.users.user);
  const isLoading = useAppSelector((state) => state.users.isLoading);

  useEffect(() => {
    if (authUser?.id) {
      dispatch(getCurrentUser());
    }
  }, [authUser?.id, dispatch]);

  if (isLoading && !user) {
    return null;
  }

  if (!user) {
    return null;
  }

  return (
    <>
      <section className="profile_page">
        <div className="profile_page_header">
          <h1>My Profile</h1>

          <p>Manage your personal information and account settings.</p>
        </div>

        <ProfileCard user={user} onEdit={() => setIsProfileOpen(true)} />

        <PersonalInformation
          user={user}
          onEdit={() => setIsPersonalOpen(true)}
        />

        <AccountInformation user={user} onEdit={() => setIsAccountOpen(true)} />
      </section>

      <EditProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      <EditPersonalInfoModal
        isOpen={isPersonalOpen}
        onClose={() => setIsPersonalOpen(false)}
      />

      <EditAccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
      />
    </>
  );
};

export default ProfilePage;
