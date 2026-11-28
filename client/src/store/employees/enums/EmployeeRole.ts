export const EmployeeRole = {
  ADMIN: "ADMIN",
  MANAGER: "MANAGER",
  WAITER: "WAITER",
  CHEF: "CHEF",
} as const;

export type EmployeeRole = (typeof EmployeeRole)[keyof typeof EmployeeRole];
