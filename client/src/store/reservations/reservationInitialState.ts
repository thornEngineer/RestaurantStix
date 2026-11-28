import type { Reservation } from "../../interfaces/Reservation.interface";

export interface ReservationState {
  reservations: Reservation[];
  selectedReservation: Reservation | null;
  page: number;
  limit: number;
  total: number;
  totalPages: number;

  isLoading: boolean;
  error: string | null;
}

export const reservationInitialState: ReservationState = {
  reservations: [],
  selectedReservation: null,
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0,

  isLoading: false,
  error: null,
};
