import { NextFunction, Request, Response } from "express";
import restaurantTableService from "../services/restaurantTableService";
import { RestaurantTableStatus } from "../generated/prisma";
import { ErrorHandler } from "../middlewares/errorMiddlewares";

class RestaurantTableController {
  async createRestaurantTable(req: Request, res: Response, next: NextFunction) {
    try {
      const restaurantTable =
        await restaurantTableService.createRestaurantTable(req.body);

      res.status(201).json({
        success: true,
        restaurantTable,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAllAvailableRestaurantTables(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const restaurantTables =
        await restaurantTableService.getAllAvailableRestaurantTables();

      res.status(200).json({
        success: true,
        restaurantTables,
      });
    } catch (error) {
      next(error);
    }
  }

  async getRestaurantTables(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;

      const search =
        typeof req.query.search === "string"
          ? req.query.search.trim()
          : undefined;

      const status =
        typeof req.query.status === "string"
          ? (req.query.status as RestaurantTableStatus)
          : undefined;

      const result = await restaurantTableService.getRestaurantTables(
        page,
        limit,
        search,
        status,
      );

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getRestaurantTableById(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const tableId = req.params.tableId as string;

      const restaurantTable =
        await restaurantTableService.getRestaurantTableById(tableId);

      res.status(200).json({
        success: true,
        restaurantTable,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateRestaurantTable(req: Request, res: Response, next: NextFunction) {
    try {
      const tableId = req.params.tableId as string;

      const restaurantTable =
        await restaurantTableService.updateRestaurantTable(tableId, req.body);

      res.status(200).json({
        success: true,
        restaurantTable,
      });
    } catch (error) {
      next(error);
    }
  }

  async uploadRestaurantTableImage(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const tableId = req.params.tableId as string;
      const file = (req.files as any)?.image;

      if (!file) {
        throw new ErrorHandler("File not uploaded.", 400);
      }

      const restaurantTable =
        await restaurantTableService.uploadRestaurantTableImage(tableId, file);

      res.status(200).json({
        success: true,
        restaurantTable,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteRestaurantTable(req: Request, res: Response, next: NextFunction) {
    try {
      const tableId = req.params.tableId as string;

      const result =
        await restaurantTableService.deleteRestaurantTable(tableId);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new RestaurantTableController();
