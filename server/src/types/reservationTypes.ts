import { ReservationStatus } from "../generated/prisma";

export interface CreateReservationDto {
  customerName: string;
  phone: string;
  guests: number;
  reservationDate: Date;
  restaurantTableId: string;
}

export interface UpdateReservationDto {
  reservationStatus?: ReservationStatus;
}

export interface ReservationConfirmedEmailData {
  customerName: string;
  tableNumber: number;
  guests: number;
}
