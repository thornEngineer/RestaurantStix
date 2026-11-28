import imagekit from "../config/imagekit";
import prisma from "../config/prisma";
import { categorySelect } from "../constants/categorySelect";
import { ErrorHandler } from "../middlewares/errorMiddlewares";
import { CreateCategoryDto, UpdateCategoryDto } from "../types/categoryTypes";

class CategoryService {
  async createCategory(data: CreateCategoryDto) {
    const category = await prisma.category.findUnique({
      where: {
        name: data.name,
      },
    });

    if (category) {
      throw new ErrorHandler("Category already exists.", 409);
    }

    const newCategory = await prisma.category.create({
      data: {
        name: data.name,
        description: data.description,
      },
      select: categorySelect,
    });

    return newCategory;
  }

  async getAllCategories() {
    const categories = await prisma.category.findMany({
      select: categorySelect,
      orderBy: {
        createdAt: "desc",
      },
    });

    return categories;
  }

  async getCategories(page: number, limit: number, search?: string) {
    const skip = (page - 1) * limit;

    const where = search
      ? {
          name: {
            contains: search,
            mode: "insensitive" as const,
          },
        }
      : {};

    const [categories, total] = await Promise.all([
      prisma.category.findMany({
        where,
        skip,
        take: limit,
        select: categorySelect,
        orderBy: {
          createdAt: "desc",
        },
      }),
      prisma.category.count({
        where,
      }),
    ]);

    return {
      categories,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getCategoryById(categoryId: string) {
    const category = await prisma.category.findUnique({
      where: {
        id: categoryId,
      },
      select: categorySelect,
    });

    if (!category) {
      throw new ErrorHandler("Category not found.", 404);
    }

    return category;
  }

  async updateCategory(categoryId: string, data: UpdateCategoryDto) {
    const category = await prisma.category.findUnique({
      where: {
        id: categoryId,
      },
    });

    if (!category) {
      throw new ErrorHandler("Category not found.", 404);
    }

    if (data.name) {
      const existingCategory = await prisma.category.findUnique({
        where: {
          name: data.name,
        },
      });

      if (existingCategory && existingCategory.id !== categoryId) {
        throw new ErrorHandler("Category already exists.", 409);
      }
    }

    const updatedCategory = await prisma.category.update({
      where: {
        id: categoryId,
      },
      data: {
        name: data.name,
        description: data.description,
      },
      select: categorySelect,
    });

    return updatedCategory;
  }

  async uploadCategoryImage(categoryId: string, file: any) {
    const category = await prisma.category.findUnique({
      where: {
        id: categoryId,
      },
    });

    if (!category) {
      throw new ErrorHandler("Category not found.", 404);
    }

    if (!file) {
      throw new ErrorHandler("File not uploaded.", 400);
    }

    if (category.imageFileId) {
      try {
        await imagekit.deleteFile(category.imageFileId);
      } catch {
        console.warn("Old category image not found. Skipping delete.");
      }
    }

    const result = await imagekit.upload({
      file: file.data,
      fileName: file.name,
      folder: "/restaurant_crm/categories",
    });

    const updatedCategory = await prisma.category.update({
      where: {
        id: categoryId,
      },
      data: {
        image: result.url,
        imageFileId: result.fileId,
      },
      select: categorySelect,
    });

    return updatedCategory;
  }

  async deleteCategory(categoryId: string) {
    const category = await prisma.category.findUnique({
      where: {
        id: categoryId,
      },
    });

    if (!category) {
      throw new ErrorHandler("Category not found.", 404);
    }

    await prisma.category.delete({
      where: {
        id: categoryId,
      },
    });

    return {
      message: "Category deleted successfully",
    };
  }
}

export default new CategoryService();
