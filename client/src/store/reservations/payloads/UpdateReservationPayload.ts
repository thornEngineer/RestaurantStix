import type { ReservationStatus } from "../enum/ReservationStatus";

export interface UpdateReservationPayload {
  id: string;
  reservationStatus: ReservationStatus;
}
