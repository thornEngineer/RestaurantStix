import { Prisma } from "../generated/prisma";
import { PreparedOrderItem } from "../types/PreparedOrderItemTypes";

export const calculateOrderTotal = (
  items: PreparedOrderItem[],
): Prisma.Decimal => {
  let totalPrice = new Prisma.Decimal(0);

  for (const item of items) {
    totalPrice = totalPrice.plus(item.price.mul(item.quantity));
  }

  return totalPrice;
};
