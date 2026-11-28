import "./NotificationMenu.scss";
import NotificationItem from "./NotificationItem";
import { useAppDispatch, useAppSelector } from "../../store/store";
import {
  clearNotifications,
  markAllNotificationsAsRead,
} from "../../store/notifications/notificationThunk";

const NotificationMenu = () => {
  const dispatch = useAppDispatch();

  const notifications = useAppSelector(
    (state) => state.notifications.notifications,
  );

  const handleAll = () => {
    dispatch(markAllNotificationsAsRead());
  };

  const handleClear = () => {
    dispatch(clearNotifications());
  };
  return (
    <div className="notification_menu">
      <div className="notification_menu_header">
        <h3>Notifications</h3>

        <button
          className="notification_menu_mark"
          type="button"
          onClick={handleAll}
        >
          Mark all
        </button>

        <button
          className="notification_menu_clear"
          type="button"
          onClick={handleClear}
        >
          Clear all
        </button>
      </div>

      <div className="notification_menu_content">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              id={notification.id}
              title={notification.title}
              description={notification.description}
              time={notification.time}
              link={notification.link}
            />
          ))
        ) : (
          <div className="notification_menu_empty">
            <h4>No notifications</h4>
            <p>You're all caught up.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationMenu;
