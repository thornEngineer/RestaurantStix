import prisma from "../config/prisma";
import bcrypt from "bcrypt";
import { ErrorHandler } from "../middlewares/errorMiddlewares";
import {
  ChangePasswordDto,
  CreateEmployeeDto,
  UpdateUserDto,
} from "../types/userTypes";
import imagekit from "../config/imagekit";
import { userSelect } from "../constants/userSelect";
import { getNotificationRecipients } from "../utils/getNotificationRecipients";
import notificationService from "./notificationService";

class UserService {
  async getUsers(page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        skip,
        take: limit,
        select: userSelect,
        orderBy: [
          {
            role: "asc",
          },
          {
            status: "asc",
          },
          {
            firstName: "asc",
          },
          {
            lastName: "asc",
          },
          {
            createdAt: "desc",
          },
        ],
      }),

      prisma.user.count(),
    ]);

    return {
      users,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getUserById(id: string) {
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
      select: userSelect,
    });

    if (!user) {
      throw new ErrorHandler("User not found.", 404);
    }

    return user;
  }

  async updateUser(id: string, data: UpdateUserDto) {
    const existingUser = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!existingUser) {
      throw new ErrorHandler("User not found.", 404);
    }

    const user = await prisma.user.update({
      where: { id },
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        role: data.role,
        status: data.status,
      },
    });

    return user;
  }

  async deleteUser(id: string) {
    const existingUser = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!existingUser) {
      throw new ErrorHandler("User not found.", 404);
    }

    await prisma.user.delete({
      where: {
        id,
      },
    });

    return {
      message: "User deleted successfully",
    };
  }

  async uploadAvatar(userId: string, file: any) {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new ErrorHandler("User not found", 404);
    }

    if (!file) {
      throw new ErrorHandler("File not uploaded", 400);
    }

    if (user.avatarFileId) {
      try {
        await imagekit.deleteFile(user.avatarFileId);
      } catch (error) {
        console.warn("Old avatar not found, skipping delete.");
      }
    }

    const result = await imagekit.upload({
      file: file.data,
      fileName: file.name,
      folder: "/restaurant_crm/avatar",
    });

    return prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        avatar: result.url,
        avatarFileId: result.fileId,
      },
    });
  }

  async changePassword(userId: string, data: ChangePasswordDto) {
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new ErrorHandler("User not found.", 404);
    }

    const isMatch = await bcrypt.compare(data.currentPassword, user.password);

    if (!isMatch) {
      throw new ErrorHandler("Current password is incorrect.", 400);
    }

    if (data.newPassword.length < 8) {
      throw new ErrorHandler(
        "Password must contain at least 8 characters.",
        400,
      );
    }

    const hashedPassword = await bcrypt.hash(data.newPassword, 10);

    await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        password: hashedPassword,
        passwordChangedAt: new Date(),
      },
    });

    return {
      message: "Password changed successfully",
    };
  }
  async createEmployee(data: CreateEmployeeDto) {
    const existingUser = await prisma.user.findUnique({
      where: {
        email: data.email,
      },
    });
    if (existingUser) {
      throw new ErrorHandler("User already exists.", 409);
    }

    if (!data.email.includes("@")) {
      throw new ErrorHandler("Please enter a valid email address", 400);
    }

    if (data.password.length < 8) {
      throw new ErrorHandler(
        "Password must be at least 8 characters long",
        400,
      );
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        password: hashedPassword,
        passwordChangedAt: new Date(),
        role: data.role,
        status: data.status,
      },
      select: userSelect,
    });

    const recipients = await getNotificationRecipients();

    for (const recipient of recipients) {
      await notificationService.createNotification({
        title: "New Employee",
        description: `${user.firstName} has joined the restaurant.`,
        link: "/dashboard/employees",
        userId: recipient.id,
      });
    }

    return user;
  }
}

export default new UserService();
