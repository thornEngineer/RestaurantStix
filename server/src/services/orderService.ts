import prisma from "../config/prisma";
import { orderSelect } from "../constants/orderSelect";
import {
  OrderStatus,
  ReservationStatus,
  RestaurantTableStatus,
} from "../generated/prisma";
import { ErrorHandler } from "../middlewares/errorMiddlewares";
import { calculateOrderTotal } from "../order/calculateOrderTotal";
import { generateOrderNumber } from "../order/generateOrderNumber";
import { getOrderTable } from "../order/getOrderTable";
import { getWaiter } from "../order/getWaiter";
import { prepareOrderItems } from "../order/prepareOrderItems";
import { newOrderEmail } from "../templates/newOrderEmail";
import { orderCompletedEmail } from "../templates/orderCompletedEmail";
import { CreateOrderDto, UpdateOrderDto } from "../types/orderTypes";
import { getNotificationRecipients } from "../utils/getNotificationRecipients";
import { sendEmail } from "../utils/sendEmail";
import notificationService from "./notificationService";
import pushNotificationService from "./pushNotificationService";

class OrderService {
  async createOrder(data: CreateOrderDto) {
    const table = await getOrderTable(data.tableId);

    const waiter = await getWaiter(data.waiterId);

    const orderItems = await prepareOrderItems(data.items);

    const totalPrice = calculateOrderTotal(orderItems);

    const orderNumber = generateOrderNumber();

    const order = await prisma.$transaction(async (tx) => {
      const order = await tx.order.create({
        data: {
          orderNumber,
          customerName: data.customerName,
          phone: data.phone,
          tableId: table.id,
          waiterId: waiter.id,
          reservationId: data.reservationId,
          totalPrice,
        },
      });

      for (const item of orderItems) {
        await tx.orderItem.create({
          data: {
            orderId: order.id,
            menuItemId: item.menuItemId,
            quantity: item.quantity,
            price: item.price,
          },
        });
      }

      await tx.restaurantTable.update({
        where: {
          id: table.id,
        },
        data: {
          restaurantStatusTable: RestaurantTableStatus.OCCUPIED,
        },
      });

      if (data.reservationId) {
        await tx.reservation.update({
          where: {
            id: data.reservationId,
          },
          data: {
            reservationStatus: ReservationStatus.CONFIRMED,
          },
        });
      }

      return tx.order.findUnique({
        where: {
          id: order.id,
        },
        select: orderSelect,
      });
    });

    if (!order) {
      throw new ErrorHandler("Failed to create order", 500);
    }

    const recipients = await getNotificationRecipients();

    for (const recipient of recipients) {
      if (recipient.settings?.orderAlerts) {
        await notificationService.createNotification({
          title: "New Order",
          description: `Table #${table.number} created a new order.`,
          link: "/dashboard/orders",
          userId: recipient.id,
        });
      }

      if (recipient.settings?.pushNotifications) {
        await pushNotificationService.sendPushNotification(
          recipient.id,
          "New Order",
          `Table #${table.number} created a new order.`,
          "/dashboard/orders",
        );
      }

      if (recipient.settings?.emailNotifications) {
        await sendEmail(
          recipient.email,
          "New Order",
          newOrderEmail({
            orderNumber: order.orderNumber,
            tableNumber: table.number,
          }),
        );
      }
    }

    return order;
  }

  async getOrders(
    page: number,
    limit: number,
    search?: string,
    status?: OrderStatus,
  ) {
    const skip = (page - 1) * limit;

    const orderNumber = search ? Number(search) : NaN;

    const where = {
      ...(status && {
        orderStatus: status,
      }),

      ...(search && {
        OR: [
          ...(Number.isNaN(orderNumber)
            ? []
            : [
                {
                  orderNumber,
                },
              ]),

          {
            customerName: {
              contains: search,
              mode: "insensitive" as const,
            },
          },

          {
            phone: {
              contains: search,
            },
          },

          ...(Number.isNaN(orderNumber)
            ? []
            : [
                {
                  table: {
                    is: {
                      number: orderNumber,
                    },
                  },
                },
              ]),
        ],
      }),
    };

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        skip,
        take: limit,
        where,
        select: orderSelect,
        orderBy: {
          createdAt: "desc",
        },
      }),

      prisma.order.count({
        where,
      }),
    ]);

    return {
      orders,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getOrderById(orderId: string) {
    const order = await prisma.order.findUnique({
      where: {
        id: orderId,
      },
      select: orderSelect,
    });

    if (!order) {
      throw new ErrorHandler("Order not found", 404);
    }

    return order;
  }

  async updateOrder(orderId: string, data: UpdateOrderDto) {
    const order = await prisma.order.findUnique({
      where: {
        id: orderId,
      },
    });

    if (!order) {
      throw new ErrorHandler("Order not found", 404);
    }

    if (
      order.orderStatus === OrderStatus.COMPLETED ||
      order.orderStatus === OrderStatus.CANCELLED
    ) {
      throw new ErrorHandler("Order is already closed", 400);
    }

    const updatedOrder = await prisma.$transaction(async (tx) => {
      const updatedOrder = await tx.order.update({
        where: {
          id: orderId,
        },
        data: {
          orderStatus: data.orderStatus,
        },
      });

      if (
        updatedOrder.orderStatus === OrderStatus.COMPLETED ||
        updatedOrder.orderStatus === OrderStatus.CANCELLED
      ) {
        await tx.restaurantTable.update({
          where: {
            id: updatedOrder.tableId,
          },
          data: {
            restaurantStatusTable: RestaurantTableStatus.AVAILABLE,
          },
        });
      }

      if (
        updatedOrder.orderStatus === OrderStatus.COMPLETED &&
        updatedOrder.reservationId
      ) {
        await tx.reservation.update({
          where: {
            id: updatedOrder.reservationId,
          },
          data: {
            reservationStatus: ReservationStatus.COMPLETED,
          },
        });
      }

      return tx.order.findUnique({
        where: {
          id: updatedOrder.id,
        },
        select: orderSelect,
      });
    });

    if (!updatedOrder) {
      throw new ErrorHandler("Failed to update order", 500);
    }

    if (data.orderStatus === OrderStatus.COMPLETED) {
      const recipients = await getNotificationRecipients();

      for (const recipient of recipients) {
        if (recipient.settings?.orderAlerts) {
          await notificationService.createNotification({
            title: "Order Completed",
            description: `Order #${updatedOrder.orderNumber} has been completed.`,
            link: "/dashboard/orders",
            userId: recipient.id,
          });
        }

        if (recipient.settings?.pushNotifications) {
          await pushNotificationService.sendPushNotification(
            recipient.id,
            "Order Completed",
            `Order #${updatedOrder.orderNumber} has been completed.`,
            "/dashboard/orders",
          );
        }

        if (recipient.settings?.emailNotifications) {
          await sendEmail(
            recipient.email,
            "Order Completed",
            orderCompletedEmail({
              orderNumber: updatedOrder.orderNumber,
            }),
          );
        }
      }
    }

    return updatedOrder;
  }

  async deleteOrder(orderId: string) {
    const order = await prisma.order.findUnique({
      where: {
        id: orderId,
      },
    });

    if (!order) {
      throw new ErrorHandler("Order not found", 404);
    }

    return prisma.$transaction(async (tx) => {
      await tx.orderItem.deleteMany({
        where: {
          orderId,
        },
      });

      await tx.restaurantTable.update({
        where: {
          id: order.tableId,
        },
        data: {
          restaurantStatusTable: RestaurantTableStatus.AVAILABLE,
        },
      });

      await tx.order.delete({
        where: {
          id: orderId,
        },
      });
      return {
        message: "Order deleted successfully",
      };
    });
  }
}

export default new OrderService();
