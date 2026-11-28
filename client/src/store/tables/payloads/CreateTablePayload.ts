import type { TableLocation } from "../enums/TableLocation";

export interface CreateTablePayload {
  number: number;
  capacity: number;
  location: TableLocation;
}
