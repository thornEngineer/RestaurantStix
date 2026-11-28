export interface CreateReservationPayload {
  customerName: string;
  phone: string;

  guests: number;

  tableId: string;

  date: string;
  time: string;
}
