import type React from "react";
import "./Header.scss";
import { FaBars, FaBell, FaUserCircle, FaUtensils } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import ProfileMenu from "../../profile/ProfileMenu";
import NotificationMenu from "../../notification/NotificationMenu";
import { useAppSelector } from "../../../store/store";
import GlobalSearch from "../search/GlobalSearch";

interface HeaderProps {
  setIsSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Header = ({ setIsSidebarOpen }: HeaderProps) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  const notifications = useAppSelector(
    (state) => state.notifications.notifications,
  );

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead,
  ).length;

  const handleLogoClick = () => {
    if (window.innerWidth <= 1024) {
      setIsSidebarOpen(false);
    }
  };

  const toggleProfile = () => {
    setIsProfileOpen((prev) => !prev);
  };

  const toggleNotification = () => {
    setIsNotificationOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setIsProfileOpen(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="header">
      <div className="header__wrapper">
        <button
          className="header__menu"
          type="button"
          onClick={() => setIsSidebarOpen(true)}
        >
          <FaBars />
        </button>

        <Link
          to="/dashboard"
          className="header__logo"
          onClick={handleLogoClick}
        >
          <FaUtensils />
          Restaurant CRM
        </Link>

        <div className="header__search">
          <GlobalSearch />
        </div>

        <div className="header__actions">
          <div className="header__notification_wrapper" ref={notificationRef}>
            <button
              className={`header__notification ${
                isNotificationOpen ? "active" : ""
              }`}
              type="button"
              aria-label="Notifications"
              onClick={toggleNotification}
            >
              <FaBell />

              {unreadCount > 0 && (
                <span className="header__notification_count">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>

            {isNotificationOpen && <NotificationMenu />}
          </div>

          <div className="header__profile_wrapper" ref={profileRef}>
            <button
              className={`header__profile ${isProfileOpen ? "active" : ""}`}
              type="button"
              aria-label="Profile"
              onClick={toggleProfile}
            >
              <FaUserCircle />
            </button>

            {isProfileOpen && <ProfileMenu />}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
