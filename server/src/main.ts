import express from "express";
import fileUpload from "express-fileupload";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import categoryRoutes from "./routes/categoryRoutes";
import menuItemRoutes from "./routes/menuItemRoutes";
import orderRoutes from "./routes/orderRoutes";
import restaurantTableRoutes from "./routes/restaurantTableRoutes";
import reservationRoutes from "./routes/reservationRoutes";
import notificationRoutes from "./routes/notificationRoutes";
import settingsRoutes from "./routes/settingsRoutes";
import customerRoutes from "./routes/customerAuthRoutes";
import pushSubscriptionRoutes from "./routes/pushSubscriptionRoutes";
import { errorMiddleware } from "./middlewares/errorMiddlewares";

dotenv.config();

const server = express();

server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.use(
  fileUpload({
    createParentPath: true,
  }),
);
server.use(
  cors({
    origin: [String(process.env.FRONTEND_URL)],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);

server.use("/api/v1/auth", authRoutes);
server.use("/api/v1/users", userRoutes);
server.use("/api/v1/customers", customerRoutes);
server.use("/api/v1/categories", categoryRoutes);
server.use("/api/v1/menu-items", menuItemRoutes);
server.use("/api/v1/restaurant-tables", restaurantTableRoutes);
server.use("/api/v1/orders", orderRoutes);
server.use("/api/v1/reservations", reservationRoutes);
server.use("/api/v1/notifications", notificationRoutes);
server.use("/api/v1/settings", settingsRoutes);
server.use("/api/v1/notifications/push", pushSubscriptionRoutes);

server.get("/api/welcome", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Restaurant CRM",
  });
});

server.use(errorMiddleware);

export default server;
