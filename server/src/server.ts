import http from "http";
import server from "./main";
import prisma from "./config/prisma";
import { initSocket } from "./utils/socket";

const StartServer = async () => {
  try {
    await prisma.$connect();

    console.log("✅ Database connected");

    const httpServer = http.createServer(server);

    initSocket(httpServer);

    httpServer.listen(Number(process.env.PORT), () => {
      console.log(`Server listening on port: ${process.env.PORT}`);
    });
  } catch (error) {
    console.error(`❌ Database connection failed: ${error}`);

    process.exit(1);
  }
};

StartServer();
