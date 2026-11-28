export interface SettingsResponse {
  language: "EN" | "UK";
  theme: "DARK" | "LIGHT";

  emailNotifications: boolean;
  pushNotifications: boolean;
  orderAlerts: boolean;
  reservationAlerts: boolean;

  twoFactor: boolean;
  passwordExpiration: boolean;
  suspiciousLoginAlerts: boolean;

  defaultDashboard: "Dashboard" | "Orders";
  dateFormat: "DD_MM_YYYY" | "YYYY_MM_DD";
  timeFormat: "HOURS_24" | "HOURS_12";
  autoRefresh: boolean;
}
