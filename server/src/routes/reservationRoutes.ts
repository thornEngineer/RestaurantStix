import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { roleMiddleware } from "../middlewares/roleMiddleware";
import reservationController from "../controllers/reservationController";

const router = Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  reservationController.createReservation,
);

router.get(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  reservationController.getReservations,
);

router.get(
  "/:reservationId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  reservationController.getReservationById,
);

router.put(
  "/:reservationId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  reservationController.updateReservation,
);

router.delete(
  "/:reservationId",
  authMiddleware,
  roleMiddleware("ADMIN", "MANAGER"),
  reservationController.deleteReservation,
);
export default router;
