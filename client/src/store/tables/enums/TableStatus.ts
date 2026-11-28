export const TableStatus = {
  AVAILABLE: "AVAILABLE",
  OCCUPIED: "OCCUPIED",
  RESERVED: "RESERVED",
} as const;

export type TableStatus = (typeof TableStatus)[keyof typeof TableStatus];
