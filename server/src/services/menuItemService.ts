import imagekit from "../config/imagekit";
import prisma from "../config/prisma";
import { menuItemSelect } from "../constants/menuItemSelect";
import { ErrorHandler } from "../middlewares/errorMiddlewares";
import { CreateMenuItemDto, UpdateMenuItemDto } from "../types/menuItemTypes";
import { getNotificationRecipients } from "../utils/getNotificationRecipients";
import notificationService from "./notificationService";

class MenuItemService {
  async createMenuItem(data: CreateMenuItemDto) {
    const category = await prisma.category.findUnique({
      where: {
        id: data.categoryId,
      },
    });

    if (!category) {
      throw new ErrorHandler("Category not found", 404);
    }

    const menuItem = await prisma.menuItem.findFirst({
      where: {
        name: data.name,
      },
    });

    if (menuItem) {
      throw new ErrorHandler("Menu item already exists", 409);
    }

    return prisma.menuItem.create({
      data: {
        name: data.name,
        description: data.description,
        price: data.price,
        categoryId: data.categoryId,
        status: data.status,
      },
      select: menuItemSelect,
    });
  }

  async getAllMenuItems() {
    return prisma.menuItem.findMany({
      where: {
        status: "AVAILABLE",
      },
      select: menuItemSelect,
      orderBy: {
        name: "asc",
      },
    });
  }

  async getMenuItems(
    page: number,
    limit: number,
    search?: string,
    categoryId?: string,
  ) {
    const skip = (page - 1) * limit;

    const where = {
      ...(search && {
        name: {
          contains: search,
          mode: "insensitive" as const,
        },
      }),

      ...(categoryId && {
        categoryId,
      }),
    };

    const [menuItems, total] = await Promise.all([
      prisma.menuItem.findMany({
        where,
        skip,
        take: limit,
        select: menuItemSelect,
        orderBy: {
          createdAt: "desc",
        },
      }),

      prisma.menuItem.count({
        where,
      }),
    ]);

    return {
      menuItems,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getMenuItemById(menuItemId: string) {
    const menuItem = await prisma.menuItem.findUnique({
      where: {
        id: menuItemId,
      },
      select: menuItemSelect,
    });

    if (!menuItem) {
      throw new ErrorHandler("Menu item not found.", 404);
    }

    return menuItem;
  }

  async updateMenuItem(menuItemId: string, data: UpdateMenuItemDto) {
    if (data.categoryId) {
      const category = await prisma.category.findUnique({
        where: {
          id: data.categoryId,
        },
      });

      if (!category) {
        throw new ErrorHandler("Category not found", 404);
      }
    }

    const menuItem = await prisma.menuItem.findUnique({
      where: {
        id: menuItemId,
      },
    });

    if (!menuItem) {
      throw new ErrorHandler("Menu item not found.", 404);
    }

    if (data.name) {
      const existingMenuItem = await prisma.menuItem.findFirst({
        where: {
          name: data.name,
        },
      });

      if (existingMenuItem && existingMenuItem.id !== menuItemId) {
        throw new ErrorHandler("Menu item already exists.", 409);
      }
    }

    const updatedMenuItem = await prisma.menuItem.update({
      where: {
        id: menuItemId,
      },
      data: {
        name: data.name,
        description: data.description,
        price: data.price,
        categoryId: data.categoryId,
        status: data.status,
      },
      select: menuItemSelect,
    });

    if (menuItem.status !== "UNAVAILABLE" && data.status === "UNAVAILABLE") {
      const recipients = await getNotificationRecipients();

      for (const recipient of recipients) {
        await notificationService.createNotification({
          title: "Menu Item Unavailable",
          description: `${updatedMenuItem.name} is currently unavailable.`,
          link: "/dashboard/menu",
          userId: recipient.id,
        });
      }
    }

    if (menuItem.status === "UNAVAILABLE" && data.status === "AVAILABLE") {
      const recipients = await getNotificationRecipients();

      for (const recipient of recipients) {
        await notificationService.createNotification({
          title: "Menu Item Available",
          description: `${updatedMenuItem.name} is available again.`,
          link: "/dashboard/menu",
          userId: recipient.id,
        });
      }
    }

    return updatedMenuItem;
  }

  async uploadMenuItemImage(menuItemId: string, file: any) {
    const menuItem = await prisma.menuItem.findUnique({
      where: {
        id: menuItemId,
      },
    });

    if (!menuItem) {
      throw new ErrorHandler("Menu item not found.", 404);
    }

    if (!file) {
      throw new ErrorHandler("File not uploaded.", 400);
    }

    if (menuItem.imageFileId) {
      try {
        await imagekit.deleteFile(menuItem.imageFileId);
      } catch (error) {
        console.warn("Old menu item image not found. Skipping delete.");
      }
    }

    const result = await imagekit.upload({
      file: file.data,
      fileName: file.name,
      folder: "/restaurant_crm/menu-items",
    });

    const updatedMenuItem = await prisma.menuItem.update({
      where: {
        id: menuItemId,
      },
      data: {
        image: result.url,
        imageFileId: result.fileId,
      },
      select: menuItemSelect,
    });

    return updatedMenuItem;
  }

  async deleteMenuItem(menuItemId: string) {
    const menuItem = await prisma.menuItem.findUnique({
      where: { id: menuItemId },
    });

    if (!menuItem) {
      throw new ErrorHandler("Menu item not found", 404);
    }

    await prisma.menuItem.delete({
      where: { id: menuItemId },
    });

    return {
      message: "Menu item deleted successfully",
    };
  }
}

export default new MenuItemService();
