import { createAsyncThunk } from "@reduxjs/toolkit";
import { getSettingsService } from "./services/getSettingsService";
import { mapSettingsResponseToState } from "./mappers/settingsMapper";
import type { UpdateSettingsPayload } from "./payloads/UpdateSettingsPayload";
import { updateSettingsService } from "./services/updateSettingsService";
import {
  subscribeToPushNotifications,
  unsubscribeFromPushNotifications,
} from "./services/pushNotificationService";
import { logoutOtherSessionsService } from "./services/logoutOtherSessionsService";
import { getSessionsService } from "./services/getSessionsService";
import { setupTwoFactorService } from "./services/setupTwoFactorService";
import { verifyTwoFactorService } from "./services/verifyTwoFactorService";

export const getSettings = createAsyncThunk(
  "settings/getSettings",
  async (_, thunkAPI) => {
    try {
      const settings = await getSettingsService();

      return mapSettingsResponseToState(settings);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get settings");
    }
  },
);

export const updateSettings = createAsyncThunk(
  "settings/updateSettings",
  async (payload: UpdateSettingsPayload, thunkAPI) => {
    try {
      const settings = await updateSettingsService(payload);

      return mapSettingsResponseToState(settings);
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to update settings");
    }
  },
);

export const setupTwoFactor = createAsyncThunk(
  "settings/setupTwoFactor",
  async (_, thunkAPI) => {
    try {
      return await setupTwoFactorService();
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue(
        "Failed to setup two-factor authentication",
      );
    }
  },
);

export const verifyTwoFactor = createAsyncThunk(
  "settings/verifyTwoFactor",
  async (code: string, thunkAPI) => {
    try {
      return await verifyTwoFactorService({ code });
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue(
        "Failed to verify two-factor authentication",
      );
    }
  },
);

export const subscribePushNotifications = createAsyncThunk(
  "settings/subscribePushNotifications",
  async (_, thunkAPI) => {
    try {
      await subscribeToPushNotifications();

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to enable push notifications",
      );
    }
  },
);

export const unsubscribePushNotifications = createAsyncThunk(
  "settings/unsubscribePushNotifications",
  async (_, thunkAPI) => {
    try {
      await unsubscribeFromPushNotifications();

      return false;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to disable push notifications",
      );
    }
  },
);

export const getSessions = createAsyncThunk(
  "settings/getSessions",
  async (_, thunkAPI) => {
    try {
      const sessions = await getSessionsService();

      return sessions;
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to get sessions");
    }
  },
);

export const logoutOtherSessions = createAsyncThunk(
  "settings/logoutOtherSessions",
  async (_, thunkAPI) => {
    try {
      const result = await logoutOtherSessionsService();

      return result;
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }

      return thunkAPI.rejectWithValue("Failed to logout other sessions");
    }
  },
);
