import { Prisma } from "../generated/prisma";

export interface PreparedOrderItem {
  menuItemId: string;
  quantity: number;
  price: Prisma.Decimal;
}
