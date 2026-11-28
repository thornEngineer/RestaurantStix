import api from "../../../api/interceptor";

const markAllNotificationsAsReadService = async (): Promise<void> => {
  await api.patch("/notifications/read-all");
};

export default markAllNotificationsAsReadService;
