import { NextFunction, Request, Response } from "express";
import reservationService from "../services/reservationService";
import { ReservationStatus } from "../generated/prisma";

class ReservationController {
  async createReservation(req: Request, res: Response, next: NextFunction) {
    try {
      const reservation = await reservationService.createReservation(req.body);

      res.status(201).json({
        success: true,
        reservation,
      });
    } catch (error) {
      next(error);
    }
  }

  async getReservations(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;

      const search =
        typeof req.query.search === "string" ? req.query.search : undefined;

      const status =
        typeof req.query.status === "string"
          ? (req.query.status as ReservationStatus)
          : undefined;

      const result = await reservationService.getReservations(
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

  async getReservationById(req: Request, res: Response, next: NextFunction) {
    try {
      const reservationId = req.params.reservationId as string;

      const reservation =
        await reservationService.getReservationById(reservationId);

      res.status(200).json({
        success: true,
        reservation,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateReservation(req: Request, res: Response, next: NextFunction) {
    try {
      const reservationId = req.params.reservationId as string;

      const reservation = await reservationService.updateReservation(
        reservationId,
        req.body,
      );

      res.status(200).json({
        success: true,
        reservation,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteReservation(req: Request, res: Response, next: NextFunction) {
    try {
      const reservationId = req.params.reservationId as string;

      const result = await reservationService.deleteReservation(reservationId);

      res.status(200).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new ReservationController();
