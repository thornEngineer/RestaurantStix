import "./PreferenceSettings.scss";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import {
  setDefaultDashboard,
  setDateFormat,
  setTimeFormat,
  toggleAutoRefresh,
} from "../../../store/settings/settingsSlice";
import { updateSettings } from "../../../store/settings/settingsThunk";

const PreferenceSettings = () => {
  const dispatch = useAppDispatch();

  const preferences = useAppSelector((state) => state.settings.preferences);

  const handleDefaultDashboard = () => {
    const newValue =
      preferences.defaultDashboard === "Dashboard" ? "Orders" : "Dashboard";

    dispatch(setDefaultDashboard(newValue));

    dispatch(
      updateSettings({
        defaultDashboard: newValue,
      }),
    );
  };

  const handleDateFormat = () => {
    const newValue =
      preferences.dateFormat === "DD/MM/YYYY" ? "YYYY-MM-DD" : "DD/MM/YYYY";

    dispatch(setDateFormat(newValue));

    dispatch(
      updateSettings({
        dateFormat: newValue,
      }),
    );
  };

  const handleTimeFormat = () => {
    const newValue =
      preferences.timeFormat === "24 Hours" ? "12 Hours" : "24 Hours";

    dispatch(setTimeFormat(newValue));

    dispatch(
      updateSettings({
        timeFormat: newValue,
      }),
    );
  };

  const handleAutoRefresh = () => {
    const newValue = !preferences.autoRefresh;

    dispatch(toggleAutoRefresh());

    dispatch(
      updateSettings({
        autoRefresh: newValue,
      }),
    );
  };

  return (
    <section className="preference_settings">
      <div className="preference_settings_header">
        <h2>Preferences</h2>
      </div>

      <div className="preference_settings_content">
        <div className="preference_settings_item">
          <div className="preference_settings_information">
            <h3>Default Dashboard</h3>
            <p>Choose the page that opens after login.</p>
          </div>

          <button
            className="preference_settings_button"
            type="button"
            onClick={handleDefaultDashboard}
          >
            {preferences.defaultDashboard}
          </button>
        </div>

        <div className="preference_settings_item">
          <div className="preference_settings_information">
            <h3>Date Format</h3>
            <p>Select your preferred date format.</p>
          </div>

          <button
            className="preference_settings_button"
            type="button"
            onClick={handleDateFormat}
          >
            {preferences.dateFormat}
          </button>
        </div>

        <div className="preference_settings_item">
          <div className="preference_settings_information">
            <h3>Time Format</h3>
            <p>Choose the preferred time display.</p>
          </div>

          <button
            className="preference_settings_button"
            type="button"
            onClick={handleTimeFormat}
          >
            {preferences.timeFormat}
          </button>
        </div>

        <div className="preference_settings_item">
          <div className="preference_settings_information">
            <h3>Auto Refresh</h3>
            <p>Automatically refresh dashboard data.</p>
          </div>

          <button
            className="preference_settings_button"
            type="button"
            onClick={handleAutoRefresh}
          >
            {preferences.autoRefresh ? "Disabled" : "Enabled"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default PreferenceSettings;
