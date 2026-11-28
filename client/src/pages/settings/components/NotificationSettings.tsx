import "./NotificationSettings.scss";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import { toggleNotification } from "../../../store/settings/settingsSlice";
import {
  subscribePushNotifications,
  unsubscribePushNotifications,
  updateSettings,
} from "../../../store/settings/settingsThunk";

const NotificationSettings = () => {
  const dispatch = useAppDispatch();

  const notifications = useAppSelector((state) => state.settings.notifications);

  const handleNotification = async (key: keyof typeof notifications) => {
    const newValue = !notifications[key];

    if (key === "pushNotifications") {
      try {
        if (newValue) {
          await dispatch(subscribePushNotifications()).unwrap();
        } else {
          await dispatch(unsubscribePushNotifications()).unwrap();
        }

        await dispatch(
          updateSettings({
            [key]: newValue,
          }),
        ).unwrap();
      } catch (error) {
        console.error("Push notification settings error:", error);
      }

      return;
    }

    dispatch(toggleNotification(key));

    dispatch(
      updateSettings({
        [key]: newValue,
      }),
    );
  };

  return (
    <section className="notification_settings">
      <div className="notification_settings_header">
        <h2>Notifications</h2>
      </div>

      <div className="notification_settings_content">
        <div className="notification_settings_item">
          <div className="notification_settings_information">
            <h3>Email Notifications</h3>

            <p>Receive important updates by email.</p>
          </div>

          <button
            className="notification_settings_button"
            type="button"
            onClick={() => handleNotification("emailNotifications")}
          >
            {notifications.emailNotifications ? "Disable" : "Enable"}
          </button>
        </div>

        <div className="notification_settings_item">
          <div className="notification_settings_information">
            <h3>Push Notifications</h3>

            <p>Receive browser notifications.</p>
          </div>

          <button
            className="notification_settings_button"
            type="button"
            onClick={() => handleNotification("pushNotifications")}
          >
            {notifications.pushNotifications ? "Disable" : "Enable"}
          </button>
        </div>

        <div className="notification_settings_item">
          <div className="notification_settings_information">
            <h3>Order Alerts</h3>

            <p>Get notified when a new order is created.</p>
          </div>

          <button
            className="notification_settings_button"
            type="button"
            onClick={() => handleNotification("orderAlerts")}
          >
            {notifications.orderAlerts ? "Disable" : "Enable"}
          </button>
        </div>

        <div className="notification_settings_item">
          <div className="notification_settings_information">
            <h3>Reservation Alerts</h3>

            <p>Receive notifications about reservations.</p>
          </div>

          <button
            className="notification_settings_button"
            type="button"
            onClick={() => handleNotification("reservationAlerts")}
          >
            {notifications.reservationAlerts ? "Disable" : "Enable"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default NotificationSettings;
