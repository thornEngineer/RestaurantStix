import { randomInt } from "crypto";

export const generateOrderNumber = (): number => {
  return randomInt(1000, 10000);
};
