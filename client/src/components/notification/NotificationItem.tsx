import type { Notification } from "../../interfaces/Notification.interface";
import "./NotificationItem.scss";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../store/store";
import { markNotificationAsRead } from "../../store/notifications/notificationThunk";

type NotificationItemProps = Pick<
  Notification,
  "id" | "title" | "description" | "time" | "link"
>;

const NotificationItem = ({
  id,
  title,
  description,
  time,
  link,
}: NotificationItemProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleOpen = () => {
    dispatch(markNotificationAsRead(id));

    navigate(link);
  };

  return (
    <div
      className="notification_item"
      onClick={handleOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          handleOpen();
        }
      }}
    >
      <div className="notification_item_content">
        <h4>{title}</h4>

        <p>{description}</p>
      </div>

      <span className="notification_item_time">{time}</span>
    </div>
  );
};

export default NotificationItem;
