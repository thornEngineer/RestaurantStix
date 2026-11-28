import type {
  DateFormat,
  DefaultDashboard,
  Language,
  Theme,
  TimeFormat,
} from "../settingsInitialState";

export interface UpdateSettingsPayload {
  language?: Language;
  theme?: Theme;

  emailNotifications?: boolean;
  pushNotifications?: boolean;
  orderAlerts?: boolean;
  reservationAlerts?: boolean;

  twoFactor?: boolean;
  passwordExpiration?: boolean;
  suspiciousLoginAlerts?: boolean;

  defaultDashboard?: DefaultDashboard;
  dateFormat?: DateFormat;
  timeFormat?: TimeFormat;
  autoRefresh?: boolean;
}
