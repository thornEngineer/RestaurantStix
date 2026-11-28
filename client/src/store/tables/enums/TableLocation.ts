export const TableLocation = {
  MAIN_HALL: "MAIN_HALL",
  TERRACE_HALL: "TERRACE_HALL",
  VIP_HALL: "VIP_HALL",
  PRIVATE_HALL: "PRIVATE_HALL",
} as const;

export type TableLocation = (typeof TableLocation)[keyof typeof TableLocation];
