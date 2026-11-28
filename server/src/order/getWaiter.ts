import prisma from "../config/prisma";
import { UserRole } from "../generated/prisma";
import { ErrorHandler } from "../middlewares/errorMiddlewares";

export const getWaiter = async (waiterId: string) => {
  const waiter = await prisma.user.findUnique({
    where: {
      id: waiterId,
    },
  });

  if (!waiter) {
    throw new ErrorHandler("Waiter not found", 404);
  }

  if (waiter.role !== UserRole.WAITER) {
    throw new ErrorHandler("User is not a waiter", 400);
  }

  return waiter;
};
