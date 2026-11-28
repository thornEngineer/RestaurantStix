import { NextFunction, Request, Response } from "express";
import categoryService from "../services/categoryService";
import { ErrorHandler } from "../middlewares/errorMiddlewares";

class CategoryController {
  async createCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await categoryService.createCategory(req.body);

      res.status(201).json({
        success: true,
        category,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllCategories(req: Request, res: Response, next: NextFunction) {
    try {
      const categories = await categoryService.getAllCategories();

      res.status(200).json({
        success: true,
        categories,
      });
    } catch (error) {
      next(error);
    }
  }

  async getCategories(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 6;
      const search = req.query.search as string | undefined;

      const result = await categoryService.getCategories(page, limit, search);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getCategoryById(req: Request, res: Response, next: NextFunction) {
    try {
      const categoryId = req.params.categoryId as string;

      const category = await categoryService.getCategoryById(categoryId);

      res.status(200).json({
        success: true,
        category,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const categoryId = req.params.categoryId as string;

      const category = await categoryService.updateCategory(
        categoryId,
        req.body,
      );

      res.status(200).json({
        success: true,
        category,
      });
    } catch (error) {
      next(error);
    }
  }

  async uploadCategoryImage(req: Request, res: Response, next: NextFunction) {
    try {
      const categoryId = req.params.categoryId as string;
      const file = (req.files as any)?.image;

      if (!file) {
        throw new ErrorHandler("File not uploaded.", 400);
      }

      const category = await categoryService.uploadCategoryImage(
        categoryId,
        file,
      );

      res.status(200).json({
        success: true,
        category,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const categoryId = req.params.categoryId as string;

      const result = await categoryService.deleteCategory(categoryId);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new CategoryController();
