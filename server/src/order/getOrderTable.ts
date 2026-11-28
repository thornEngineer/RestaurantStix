import prisma from "../config/prisma";
import { RestaurantTableStatus } from "../generated/prisma";
import { ErrorHandler } from "../middlewares/errorMiddlewares";

export const getOrderTable = async (tableId: string) => {
  const table = await prisma.restaurantTable.findUnique({
    where: {
      id: tableId,
    },
  });

  if (!table) {
    throw new ErrorHandler("Restaurant table not found", 404);
  }

  if (table.restaurantStatusTable === RestaurantTableStatus.OCCUPIED) {
    throw new ErrorHandler("Restaurant table is occupied", 400);
  }

  return table;
};
