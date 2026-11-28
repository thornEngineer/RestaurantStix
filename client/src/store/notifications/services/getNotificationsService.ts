import api from "../../../api/interceptor";
import type { Notification } from "../../../interfaces/Notification.interface";

export interface GetNotificationsResponse {
  success: boolean;
  notifications: Notification[];
}

const getNotificationsService = async (): Promise<Notification[]> => {
  const response = await api.get<GetNotificationsResponse>("/notifications");

  return response.data.notifications;
};

export default getNotificationsService;
