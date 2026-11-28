import prisma from "../config/prisma";
import { reservationSelect } from "../constants/reservationSelect";
import { ReservationStatus, RestaurantTableStatus } from "../generated/prisma";
import { ErrorHandler } from "../middlewares/errorMiddlewares";
import { reservationConfirmedEmail } from "../templates/reservationConfirmedEmail";
import {
  CreateReservationDto,
  UpdateReservationDto,
} from "../types/reservationTypes";
import { getNotificationRecipients } from "../utils/getNotificationRecipients";
import { sendEmail } from "../utils/sendEmail";
import notificationService from "./notificationService";
import pushNotificationService from "./pushNotificationService";

class ReservationService {
  async createReservation(data: CreateReservationDto) {
    const table = await prisma.restaurantTable.findUnique({
      where: {
        id: data.restaurantTableId,
      },
    });

    if (!table) {
      throw new ErrorHandler("Restaurant table not found", 404);
    }

    if (table.restaurantStatusTable !== RestaurantTableStatus.AVAILABLE) {
      throw new ErrorHandler("Restaurant table is not available", 400);
    }

    if (data.guests > table.capacity) {
      throw new ErrorHandler("Number of guests exceeds table capacity", 400);
    }

    const existingReservation = await prisma.reservation.findFirst({
      where: {
        restaurantTableId: data.restaurantTableId,
        reservationDate: data.reservationDate,
        reservationStatus: {
          in: [ReservationStatus.PENDING, ReservationStatus.CONFIRMED],
        },
      },
    });

    if (existingReservation) {
      throw new ErrorHandler(
        "Restaurant table is already reserved for this time",
        409,
      );
    }

    return prisma.$transaction(async (tx) => {
      const reservation = await tx.reservation.create({
        data: {
          customerName: data.customerName,
          phone: data.phone,
          guests: data.guests,
          reservationDate: data.reservationDate,
          restaurantTableId: data.restaurantTableId,
        },
        select: reservationSelect,
      });

      await tx.restaurantTable.update({
        where: {
          id: data.restaurantTableId,
        },
        data: {
          restaurantStatusTable: RestaurantTableStatus.RESERVED,
        },
      });

      return reservation;
    });
  }

  async getReservations(
    page: number,
    limit: number,
    search?: string,
    status?: ReservationStatus,
  ) {
    const skip = (page - 1) * limit;

    const searchValue = search?.trim();

    const tableNumber = searchValue ? Number(searchValue) : NaN;

    const where = {
      ...(status && {
        reservationStatus: status,
      }),

      ...(searchValue && {
        OR: [
          {
            customerName: {
              contains: searchValue,
              mode: "insensitive" as const,
            },
          },
          {
            phone: {
              contains: searchValue,
            },
          },

          ...(!Number.isNaN(tableNumber)
            ? [
                {
                  restaurantTable: {
                    number: tableNumber,
                  },
                },
              ]
            : []),
        ],
      }),
    };

    const [reservations, total] = await Promise.all([
      prisma.reservation.findMany({
        where,
        skip,
        take: limit,
        select: reservationSelect,
        orderBy: {
          createdAt: "desc",
        },
      }),

      prisma.reservation.count({
        where,
      }),
    ]);

    return {
      reservations,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getReservationById(reservationId: string) {
    const reservation = await prisma.reservation.findUnique({
      where: {
        id: reservationId,
      },
      select: reservationSelect,
    });

    if (!reservation) {
      throw new ErrorHandler("Reservation not found", 404);
    }

    return reservation;
  }

  async updateReservation(reservationId: string, data: UpdateReservationDto) {
    const reservation = await prisma.reservation.findUnique({
      where: {
        id: reservationId,
      },
    });

    if (!reservation) {
      throw new ErrorHandler("Reservation not found", 404);
    }

    if (reservation.reservationStatus === ReservationStatus.CANCELLED) {
      throw new ErrorHandler("Cancelled reservation cannot be updated", 400);
    }

    if (reservation.reservationStatus === ReservationStatus.COMPLETED) {
      throw new ErrorHandler("Completed reservation cannot be updated", 400);
    }

    const updatedReservation = await prisma.$transaction(async (tx) => {
      const updatedReservation = await tx.reservation.update({
        where: {
          id: reservationId,
        },

        data: {
          reservationStatus: data.reservationStatus,
        },

        select: reservationSelect,
      });

      if (data.reservationStatus === ReservationStatus.CONFIRMED) {
        await tx.restaurantTable.update({
          where: {
            id: reservation.restaurantTableId,
          },

          data: {
            restaurantStatusTable: RestaurantTableStatus.OCCUPIED,
          },
        });
      }

      if (
        data.reservationStatus === ReservationStatus.CANCELLED ||
        data.reservationStatus === ReservationStatus.COMPLETED
      ) {
        await tx.restaurantTable.update({
          where: {
            id: reservation.restaurantTableId,
          },

          data: {
            restaurantStatusTable: RestaurantTableStatus.AVAILABLE,
          },
        });
      }

      return updatedReservation;
    });

    if (
      reservation.reservationStatus !== ReservationStatus.CONFIRMED &&
      data.reservationStatus === ReservationStatus.CONFIRMED
    ) {
      const table = await prisma.restaurantTable.findUnique({
        where: {
          id: reservation.restaurantTableId,
        },

        select: {
          number: true,
        },
      });
      if (table) {
        const recipients = await getNotificationRecipients();

        for (const recipient of recipients) {
          if (recipient.settings?.reservationAlerts) {
            await notificationService.createNotification({
              title: "Reservation Confirmed",
              description: `${reservation.customerName} reserved table #${table.number}.`,
              link: "/dashboard/reservations",
              userId: recipient.id,
            });
          }

          if (recipient.settings?.pushNotifications) {
            await pushNotificationService.sendPushNotification(
              recipient.id,
              "Reservation Confirmed",
              `${reservation.customerName} reserved table #${table.number}.`,
              "/dashboard/reservations",
            );
          }

          if (recipient.settings?.emailNotifications) {
            await sendEmail(
              recipient.email,
              "Reservation Confirmed",
              reservationConfirmedEmail({
                customerName: reservation.customerName,
                tableNumber: table.number,
                guests: reservation.guests,
              }),
            );
          }
        }
      }
    }

    return updatedReservation;
  }

  async deleteReservation(reservationId: string) {
    const reservation = await prisma.reservation.findUnique({
      where: {
        id: reservationId,
      },
    });

    if (!reservation) {
      throw new ErrorHandler("Reservation not found", 404);
    }

    return prisma.$transaction(async (tx) => {
      const table = await tx.restaurantTable.findUnique({
        where: {
          id: reservation.restaurantTableId,
        },
      });

      if (
        table &&
        table.restaurantStatusTable === RestaurantTableStatus.RESERVED
      ) {
        await tx.restaurantTable.update({
          where: {
            id: reservation.restaurantTableId,
          },
          data: {
            restaurantStatusTable: RestaurantTableStatus.AVAILABLE,
          },
        });
      }

      await tx.reservation.delete({
        where: {
          id: reservationId,
        },
      });

      return {
        message: "Reservation deleted successfully",
      };
    });
  }
}

export default new ReservationService();
