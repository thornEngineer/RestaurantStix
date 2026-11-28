import prisma from "../config/prisma";
import { UserRole, UserStatus } from "../generated/prisma";

export const getNotificationRecipients = async () => {
  return prisma.user.findMany({
    where: {
      role: {
        in: [UserRole.ADMIN, UserRole.MANAGER],
      },

      status: UserStatus.ACTIVE,
    },

    select: {
      id: true,
      email: true,

      settings: {
        select: {
          orderAlerts: true,
          reservationAlerts: true,
          emailNotifications: true,
          pushNotifications: true,
        },
      },
    },
  });
};
