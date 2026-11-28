import prisma from "../config/prisma";
import { ErrorHandler } from "../middlewares/errorMiddlewares";
import { CreateOrderItemDto } from "../types/orderTypes";
import { PreparedOrderItem } from "../types/PreparedOrderItemTypes";

export const prepareOrderItems = async (items: CreateOrderItemDto[]) => {
  const preparedItems: PreparedOrderItem[] = [];

  for (const item of items) {
    const menuItem = await prisma.menuItem.findUnique({
      where: {
        id: item.menuItemId,
      },
    });

    if (!menuItem) {
      throw new ErrorHandler("Menu item not found", 404);
    }

    if (item.quantity <= 0) {
      throw new ErrorHandler("Quantity must be greater than 0", 400);
    }

    preparedItems.push({
      menuItemId: menuItem.id,
      quantity: item.quantity,
      price: menuItem.price,
    });
  }

  return preparedItems;
};
