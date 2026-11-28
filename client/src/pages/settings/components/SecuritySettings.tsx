import "./SecuritySettings.scss";
import { useAppDispatch, useAppSelector } from "../../../store/store";
import { toggleSecurity } from "../../../store/settings/settingsSlice";
import {
  getSessions,
  logoutOtherSessions,
  updateSettings,
} from "../../../store/settings/settingsThunk";
import { useState } from "react";
import TwoFactorSetup from "./TwoFactorSetup";
import TwoFactorDisable from "./TwoFactorDisable";

const SecuritySettings = () => {
  const dispatch = useAppDispatch();

  const security = useAppSelector((state) => state.settings.security);

  const sessions = useAppSelector((state) => state.sessions.sessions);

  const sessionsLoading = useAppSelector((state) => state.sessions.isLoading);

  const [showSessions, setShowSessions] = useState(false);
  const [showTwoFactorSetup, setShowTwoFactorSetup] = useState(false);
  const [showTwoFactorDisable, setShowTwoFactorDisable] = useState(false);

  const handleSecurity = (key: Exclude<keyof typeof security, "twoFactor">) => {
    const newValue = !security[key];

    dispatch(toggleSecurity(key));

    dispatch(
      updateSettings({
        [key]: newValue,
      }),
    );
  };

  const handleManageSessions = () => {
    setShowSessions((prev) => !prev);

    if (!showSessions) {
      dispatch(getSessions());
    }
  };

  const handleLogoutOtherSessions = async () => {
    await dispatch(logoutOtherSessions());
  };

  return (
    <section className="security_settings">
      <div className="security_settings_header">
        <h2>Security</h2>
      </div>

      <div className="security_settings_content">
        <div className="security_settings_item">
          <div className="security_settings_information">
            <h3>Two-Factor Authentication</h3>

            <p>Add an extra layer of security to your account.</p>
          </div>

          <button
            className={`security_settings_button ${
              security.twoFactor ? "security_settings_button--enabled" : ""
            }`}
            type="button"
            onClick={() => {
              if (security.twoFactor) {
                setShowTwoFactorDisable(true);
              } else {
                setShowTwoFactorSetup(true);
              }
            }}
          >
            {security.twoFactor ? "Disable" : "Enable"}
          </button>
        </div>

        <div className="security_settings_item">
          <div className="security_settings_information">
            <h3>Login Sessions</h3>

            <p>Manage active devices and login sessions.</p>
          </div>

          <button
            className="security_settings_button"
            type="button"
            onClick={handleManageSessions}
          >
            {showSessions ? "Close" : "Manage"}
          </button>
        </div>

        {showSessions && (
          <div className="security_settings_sessions">
            <div className="security_settings_sessions_header">
              <h3>Active Sessions</h3>

              <button
                type="button"
                onClick={handleLogoutOtherSessions}
                disabled={sessionsLoading}
              >
                {sessionsLoading
                  ? "Loading..."
                  : "Log out of all other sessions"}
              </button>
            </div>

            {sessionsLoading && sessions.length === 0 ? (
              <p>Loading sessions...</p>
            ) : sessions.length === 0 ? (
              <p>No active sessions found.</p>
            ) : (
              sessions.map((session) => (
                <div className="security_settings_session" key={session.id}>
                  <div>
                    <h4>{session.userAgent || "Unknown device"}</h4>

                    <p>IP: {session.ipAddress || "Unknown"}</p>

                    <p>
                      Last active:{" "}
                      {new Date(session.lastUsedAt).toLocaleString()}
                    </p>
                  </div>

                  {session.isCurrent && <span>Current session</span>}
                </div>
              ))
            )}
          </div>
        )}

        <div className="security_settings_item">
          <div className="security_settings_information">
            <h3>Password Expiration</h3>

            <p>Require password updates every 90 days.</p>
          </div>

          <button
            className={`security_settings_button ${
              security.passwordExpiration
                ? "security_settings_button--enabled"
                : ""
            }`}
            type="button"
            onClick={() => handleSecurity("passwordExpiration")}
          >
            {security.passwordExpiration ? "Disabled" : "Enabled"}
          </button>
        </div>

        <div className="security_settings_item">
          <div className="security_settings_information">
            <h3>Suspicious Login Alerts</h3>

            <p>Receive alerts about unusual login activity.</p>
          </div>

          <button
            className={`security_settings_button ${
              security.suspiciousLoginAlerts
                ? "security_settings_button--enabled"
                : ""
            }`}
            type="button"
            onClick={() => handleSecurity("suspiciousLoginAlerts")}
          >
            {security.suspiciousLoginAlerts ? "Disabled" : "Enabled"}
          </button>
        </div>
      </div>

      {showTwoFactorSetup && (
        <TwoFactorSetup onClose={() => setShowTwoFactorSetup(false)} />
      )}

      {showTwoFactorDisable && (
        <TwoFactorDisable onClose={() => setShowTwoFactorDisable(false)} />
      )}
    </section>
  );
};

export default SecuritySettings;
