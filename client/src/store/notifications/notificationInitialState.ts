import type { Notification } from "../../interfaces/Notification.interface";

export interface NotificationState {
  notifications: Notification[];
  isLoading: boolean;
  error: string | null;
}

export const notificationInitialState: NotificationState = {
  notifications: [],
  isLoading: false,
  error: null,
};
