import { NextFunction, Request, Response } from "express";
import orderService from "../services/orderService";
import { OrderStatus } from "../generated/prisma";

class OrderController {
  async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const order = await orderService.createOrder(req.body);

      res.status(201).json({
        success: true,
        order,
      });
    } catch (error) {
      next(error);
    }
  }

  async getOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;

      const search = req.query.search as string | undefined;
      const status = req.query.status as OrderStatus | undefined;

      const result = await orderService.getOrders(page, limit, search, status);
      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getOrderById(req: Request, res: Response, next: NextFunction) {
    try {
      const orderId = req.params.orderId as string;

      const order = await orderService.getOrderById(orderId);

      res.status(200).json({
        success: true,
        order,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const orderId = req.params.orderId as string;

      const order = await orderService.updateOrder(orderId, req.body);

      res.status(200).json({
        success: true,
        order,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const orderId = req.params.orderId as string;

      const result = await orderService.deleteOrder(orderId);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new OrderController();
