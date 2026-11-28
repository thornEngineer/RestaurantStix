import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { notificationInitialState } from "./notificationInitialState";
import type { Notification } from "../../interfaces/Notification.interface";
import {
  getNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
  clearNotifications,
} from "./notificationThunk";

const notificationSlice = createSlice({
  name: "notifications",
  initialState: notificationInitialState,
  reducers: {
    addNotification: (state, action: PayloadAction<Notification>) => {
      const exists = state.notifications.some(
        (notification) => notification.id === action.payload.id,
      );

      if (exists) {
        return;
      }

      state.notifications.unshift(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getNotifications.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(getNotifications.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notifications = action.payload;
      })

      .addCase(getNotifications.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(markNotificationAsRead.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(markNotificationAsRead.fulfilled, (state, action) => {
        state.isLoading = false;

        const notification = state.notifications.find(
          (notification) => notification.id === action.payload,
        );

        if (notification) {
          notification.isRead = true;
        }
      })

      .addCase(markNotificationAsRead.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(markAllNotificationsAsRead.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(markAllNotificationsAsRead.fulfilled, (state) => {
        state.isLoading = false;

        state.notifications.forEach((notification) => {
          notification.isRead = true;
        });
      })

      .addCase(markAllNotificationsAsRead.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(clearNotifications.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })

      .addCase(clearNotifications.fulfilled, (state) => {
        state.isLoading = false;
        state.notifications = [];
      })

      .addCase(clearNotifications.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { addNotification } = notificationSlice.actions;

export default notificationSlice.reducer;
