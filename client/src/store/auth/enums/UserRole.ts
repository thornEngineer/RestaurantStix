export const UserRole = {
  ADMIN: "admin",
  MANAGER: "manager",
  WAITER: "waiter",
  CHEF: "chef",
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];
