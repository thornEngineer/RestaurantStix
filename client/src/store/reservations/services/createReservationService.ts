import api from "../../../api/interceptor";
import type { Reservation } from "../../../interfaces/Reservation.interface";
import type { CreateReservationPayload } from "../payloads/CreateReservationPayload";

export const createReservationService = async (
  payload: CreateReservationPayload,
): Promise<Reservation> => {
  const { tableId, date, time, ...data } = payload;
  const { data: response } = await api.post("/reservations", {
    ...data,
    restaurantTableId: tableId,
    reservationDate: new Date(`${date}T${time}:00`).toISOString(),
  });

  return response.reservation;
};
