import type { Socket } from "socket.io";
import jwt from "jsonwebtoken";

type SocketRole = "user" | "support";

interface TokenPayload {
  id: string | number;
  type: SocketRole;
}

export async function socketAuth(
  socket: Socket,
  next: (error?: Error) => void
) {
  try {
    const role = socket.handshake.auth?.role as unknown;

    if (role !== "user" && role !== "support") {
      return next(new Error("UNAUTHORIZED"));
    }

    const cookie = await import("cookie");
    const cookies = cookie.parseCookie(
      socket.handshake.headers.cookie ?? ""
    );

    const token =
      role === "support"
        ? cookies.admin_token
        : cookies.access_token;

    if (!token) {
      return next(new Error("UNAUTHORIZED"));
    }

    const payload = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as TokenPayload;

    if (!payload.id || payload.type !== role) {
      return next(new Error("UNAUTHORIZED"));
    }

    socket.data.userId = String(payload.id);
    socket.data.userType = role;

    return next();
  } catch {
    return next(new Error("UNAUTHORIZED"));
  }
}