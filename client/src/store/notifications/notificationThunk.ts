import { createAsyncThunk } from "@reduxjs/toolkit";
import getNotificationsService from "./services/getNotificationsService";
import markNotificationAsReadService from "./services/markNotificationAsReadService";
import markAllNotificationsAsReadService from "./services/markAllNotificationsAsReadService";
import clearNotificationsService from "./services/clearNotificationsService";

export const getNotifications = createAsyncThunk(
  "notifications/getNotifications",
  async (_, { rejectWithValue }) => {
    try {
      return await getNotificationsService();
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to get notifications",
      );
    }
  },
);

export const markNotificationAsRead = createAsyncThunk(
  "notifications/markNotificationAsRead",
  async (notificationId: string, { rejectWithValue }) => {
    try {
      await markNotificationAsReadService(notificationId);

      return notificationId;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to mark notification as read",
      );
    }
  },
);

export const markAllNotificationsAsRead = createAsyncThunk(
  "notifications/markAllNotificationsAsRead",
  async (_, { rejectWithValue }) => {
    try {
      await markAllNotificationsAsReadService();
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Failed to mark all notifications as read",
      );
    }
  },
);

export const clearNotifications = createAsyncThunk(
  "notifications/clearNotifications",
  async (_, { rejectWithValue }) => {
    try {
      await clearNotificationsService();
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to clear notifications",
      );
    }
  },
);
