import api from "../../../api/interceptor";

export const deleteReservationService = async (id: string): Promise<void> => {
  await api.delete(`/reservations/${id}`);
};
