import type { Server as HttpServer } from "node:http";
import { Server } from "socket.io";
import { socketAuth } from "./auth.middleware";
import { registerSupportEvents } from "./event/support.events";
import type {
  ClientToServerEvents, ServerToClientEvents, SocketData
} from "./socket.types";

export function initializeSocket(httpServer: HttpServer) {
  const io = new Server<
    ClientToServerEvents,
    ServerToClientEvents,
    {},
    SocketData
  >(httpServer, {
    cors: {
      origin:"http://localhost:3000",
      credentials: true
    }
  });
const supportNamespace= io.of("/support");
  supportNamespace.use(socketAuth);
  supportNamespace.on("connection", (socket) => {
    registerSupportEvents(supportNamespace, socket);
  });

  return io;
}