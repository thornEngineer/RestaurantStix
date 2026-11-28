import api from "../../../api/interceptor";

const clearNotificationsService = async (): Promise<void> => {
  await api.delete("/notifications");
};

export default clearNotificationsService;
