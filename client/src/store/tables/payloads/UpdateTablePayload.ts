import type { TableLocation } from "../enums/TableLocation";
import type { TableStatus } from "../enums/TableStatus";

export interface UpdateTablePayload {
  id: string;

  number: number;
  capacity: number;
  location: TableLocation;
  restaurantStatusTable: TableStatus;
}
