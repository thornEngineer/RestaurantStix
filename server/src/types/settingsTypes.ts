import {
  DateFormat,
  DefaultDashboard,
  SettingsLanguage,
  SettingsTheme,
  TimeFormat,
} from "../generated/prisma";

export interface UpdateSettingsDto {
  language?: SettingsLanguage;
  theme?: SettingsTheme;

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
