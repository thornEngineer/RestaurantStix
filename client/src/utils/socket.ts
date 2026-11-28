import { io, type Socket } from "socket.io-client";
import type { Notification } from "../interfaces/Notification.interface";
import { store } from "../store/store";
import { addNotification } from "../store/notifications/notificationSlice";

let socket: Socket | null = null;

export const initSocket = (userId: string) => {
  if (socket) {
    return socket;
  }

  socket = io(import.meta.env.VITE_SOCKET_URL, {
    withCredentials: true,
  });

  socket.on("connect", () => {
    console.log("Socket connected:", socket?.id);

    socket?.emit("join", userId);
  });

  socket.on("notification", (notification: Notification) => {
    store.dispatch(addNotification(notification));
  });

  socket.on("connect_error", (error) => {
    console.error("Socket connection error:", error.message);
  });

  socket.on("disconnect", (reason) => {
    console.log("Socket disconnected:", reason);
  });

  return socket;
};

export const getSocket = () => {
  if (!socket) {
    throw new Error("Socket.IO is not initialized");
  }

  return socket;
};

export const disconnectSocket = () => {
  socket?.disconnect();
  socket = null;
};
