import { NextFunction, Request, Response } from "express";
import menuItemService from "../services/menuItemService";
import { ErrorHandler } from "../middlewares/errorMiddlewares";

class MenuItemController {
  async createMenuItem(req: Request, res: Response, next: NextFunction) {
    try {
      const menuItem = await menuItemService.createMenuItem(req.body);

      res.status(201).json({
        success: true,
        menuItem,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllMenuItems(req: Request, res: Response, next: NextFunction) {
    try {
      const menuItems = await menuItemService.getAllMenuItems();

      res.status(200).json({
        success: true,
        menuItems,
      });
    } catch (error) {
      next(error);
    }
  }

  async getMenuItems(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;

      const search = req.query.search as string | undefined;
      const categoryId = req.query.categoryId as string | undefined;

      const result = await menuItemService.getMenuItems(
        page,
        limit,
        search,
        categoryId,
      );

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getMenuItemById(req: Request, res: Response, next: NextFunction) {
    try {
      const menuItemId = req.params.menuItemId as string;

      const menuItem = await menuItemService.getMenuItemById(menuItemId);

      res.status(200).json({
        success: true,
        menuItem,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateMenuItem(req: Request, res: Response, next: NextFunction) {
    try {
      const menuItemId = req.params.menuItemId as string;

      const menuItem = await menuItemService.updateMenuItem(
        menuItemId,
        req.body,
      );

      res.status(200).json({
        success: true,
        menuItem,
      });
    } catch (error) {
      next(error);
    }
  }

  async uploadMenuItemImage(req: Request, res: Response, next: NextFunction) {
    try {
      const menuItemId = req.params.menuItemId as string;
      const file = (req.files as any)?.image;

      if (!file) {
        throw new ErrorHandler("File not uploaded.", 400);
      }

      const menuItem = await menuItemService.uploadMenuItemImage(
        menuItemId,
        file,
      );

      res.status(200).json({
        success: true,
        menuItem,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteMenuItem(req: Request, res: Response, next: NextFunction) {
    try {
      const menuItemId = req.params.menuItemId as string;

      const result = await menuItemService.deleteMenuItem(menuItemId);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new MenuItemController();
