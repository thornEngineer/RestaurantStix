import api from "../../../api/interceptor";

const markNotificationAsReadService = async (
  notificationId: string,
): Promise<void> => {
  await api.patch(`/notifications/${notificationId}/read`);
};

export default markNotificationAsReadService;
