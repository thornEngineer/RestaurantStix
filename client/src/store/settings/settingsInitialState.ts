export type Language = "en" | "uk";
export type Theme = "dark" | "light";

export type DefaultDashboard = "Dashboard" | "Orders";
export type DateFormat = "DD/MM/YYYY" | "YYYY-MM-DD";
export type TimeFormat = "24 Hours" | "12 Hours";

export interface SettingsState {
  theme: Theme;
  language: Language;

  notifications: {
    emailNotifications: boolean;
    pushNotifications: boolean;
    orderAlerts: boolean;
    reservationAlerts: boolean;
  };

  security: {
    twoFactor: boolean;
    passwordExpiration: boolean;
    suspiciousLoginAlerts: boolean;
  };

  preferences: {
    defaultDashboard: DefaultDashboard;
    dateFormat: DateFormat;
    timeFormat: TimeFormat;
    autoRefresh: boolean;
  };
}

export const settingsInitialState: SettingsState = {
  theme: "dark",
  language: "en",

  notifications: {
    emailNotifications: true,
    pushNotifications: false,
    orderAlerts: true,
    reservationAlerts: true,
  },

  security: {
    twoFactor: false,
    passwordExpiration: true,
    suspiciousLoginAlerts: true,
  },

  preferences: {
    defaultDashboard: "Dashboard",
    dateFormat: "DD/MM/YYYY",
    timeFormat: "24 Hours",
    autoRefresh: true,
  },
};
