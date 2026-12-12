import type { Socket } from "socket.io";
import jwt from "jsonwebtoken";

export async function socketAuth(
  socket: Socket,
  next: (error?: Error) => void
) {
  try {
    const cookie = await import("cookie");

    const cookies = cookie.parseCookie(
      socket.handshake.headers.cookie ?? ""
    );

    const token = cookies.access_token || cookies.admin_token;

    if (!token) {
      return next(new Error("UNAUTHORIZED"));
    }

    const payload = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as { id: string | number; type: "user" | "support" };
    
    if (!payload.id || !["user", "support"].includes(payload.type)) {
      return next(new Error("UNAUTHORIZED"));
    }
  

    socket.data.userId = String(payload.id);
    socket.data.userType = payload.type;

    next();
  } catch(err) {
    console.log('err', err)
    next(new Error("UNAUTHORIZED"));
  }
}