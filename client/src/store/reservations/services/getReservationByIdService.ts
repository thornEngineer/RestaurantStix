import api from "../../../api/interceptor";

export const getReservationByIdService = async (id: string) => {
  const { data } = await api.get(`/reservations/${id}`);

  return data.reservation;
};
