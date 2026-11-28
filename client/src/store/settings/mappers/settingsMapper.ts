import type { SettingsResponse } from "../types/SettingsResponse";
import type { SettingsState } from "../settingsInitialState";

export const mapSettingsResponseToState = (
  settings: SettingsResponse,
): SettingsState => {
  return {
    theme: settings.theme === "DARK" ? "dark" : "light",

    language: settings.language === "EN" ? "en" : "uk",

    notifications: {
      emailNotifications: settings.emailNotifications,
      pushNotifications: settings.pushNotifications,
      orderAlerts: settings.orderAlerts,
      reservationAlerts: settings.reservationAlerts,
    },

    security: {
      twoFactor: settings.twoFactor,
      passwordExpiration: settings.passwordExpiration,
      suspiciousLoginAlerts: settings.suspiciousLoginAlerts,
    },

    preferences: {
      defaultDashboard: settings.defaultDashboard,
      dateFormat:
        settings.dateFormat === "DD_MM_YYYY" ? "DD/MM/YYYY" : "YYYY-MM-DD",

      timeFormat: settings.timeFormat === "HOURS_24" ? "24 Hours" : "12 Hours",

      autoRefresh: settings.autoRefresh,
    },
  };
};
