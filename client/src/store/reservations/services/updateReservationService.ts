import api from "../../../api/interceptor";
import type { Reservation } from "../../../interfaces/Reservation.interface";
import type { UpdateReservationPayload } from "../payloads/UpdateReservationPayload";

export const updateReservationService = async (
  payload: UpdateReservationPayload,
): Promise<Reservation> => {
  const { id, reservationStatus } = payload;

  const { data } = await api.put(`/reservations/${id}`, {
    reservationStatus,
  });

  return data.reservation;
};
