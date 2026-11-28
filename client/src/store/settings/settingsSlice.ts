import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  settingsInitialState,
  type Language,
  type Theme,
  type SettingsState,
  type DefaultDashboard,
  type DateFormat,
  type TimeFormat,
} from "./settingsInitialState";
import {
  getSettings,
  subscribePushNotifications,
  unsubscribePushNotifications,
  updateSettings,
} from "./settingsThunk";
import { disableTwoFactor } from "../auth/authThunk";

type NotificationKey = keyof SettingsState["notifications"];
type SecurityKey = keyof SettingsState["security"];

const settingsSlice = createSlice({
  name: "settings",

  initialState: settingsInitialState,

  reducers: {
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.language = action.payload;
    },

    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;
    },

    toggleNotification: (state, action: PayloadAction<NotificationKey>) => {
      const key = action.payload;

      state.notifications[key] = !state.notifications[key];
    },

    toggleSecurity: (state, action: PayloadAction<SecurityKey>) => {
      const key = action.payload;

      state.security[key] = !state.security[key];
    },

    setDefaultDashboard: (state, action: PayloadAction<DefaultDashboard>) => {
      state.preferences.defaultDashboard = action.payload;
    },

    setDateFormat: (state, action: PayloadAction<DateFormat>) => {
      state.preferences.dateFormat = action.payload;
    },

    setTimeFormat: (state, action: PayloadAction<TimeFormat>) => {
      state.preferences.timeFormat = action.payload;
    },

    toggleAutoRefresh: (state) => {
      state.preferences.autoRefresh = !state.preferences.autoRefresh;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getSettings.fulfilled, (_, action) => {
      return action.payload;
    });

    builder.addCase(updateSettings.fulfilled, (_, action) => {
      return action.payload;
    });

    builder.addCase(subscribePushNotifications.fulfilled, (state, action) => {
      state.notifications.pushNotifications = action.payload;
    });

    builder.addCase(unsubscribePushNotifications.fulfilled, (state, action) => {
      state.notifications.pushNotifications = action.payload;
    });

    builder.addCase(disableTwoFactor.fulfilled, (state) => {
      state.security.twoFactor = false;
    });
  },
});

export const {
  setLanguage,
  setTheme,
  toggleNotification,
  toggleSecurity,
  setDefaultDashboard,
  setDateFormat,
  setTimeFormat,
  toggleAutoRefresh,
} = settingsSlice.actions;

export default settingsSlice.reducer;
