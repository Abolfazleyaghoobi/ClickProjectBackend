import type { Namespace, Socket } from "socket.io";

import type {
  ClientToServerEvents,
  ServerToClientEvents,
  SocketData,
} from "../socket.types";
import {
  create_room_service,
  getAllmessageUser_service,
  getConversationMessage_service,
  isAccessRoom_service,
  save_laste_messaage_service,
  save_message_service,
  userLastReadAt,
} from "../../modules/support/support.service";

type IO = Namespace<ClientToServerEvents, ServerToClientEvents, {}, SocketData>;
type S = Socket<ClientToServerEvents, ServerToClientEvents, {}, SocketData>;

export function registerSupportEvents(io: Namespace, socket: S) {
  socket.on("support:join", async (payload, ack) => {
    try {
      const room = await create_room_service(socket.data.userId);
      const messageUser = await getAllmessageUser_service(room.id,socket.data.userId);
      const roomName = `conversation:${room.id}`;

      await socket.join(roomName);

      ack({
        ok: true,
        conversation_id: room.id,
        messages: messageUser,
      });
    } catch (error) {
      ack({
        ok: false,
        error: "JOIN FAILED",
      });
    }
  });

  socket.on("support:joinAdmin", async (payload, ack) => {
    try {
    
      const room = payload.roomId;
    

      let messageUser;
      
      if (room !== undefined) {
        messageUser = await getConversationMessage_service(room);
      }
      if(messageUser=== "no conversation") {
        ack({
        ok: false,
        error: "JOIN FAILED",
      });
      } ;

      const roomName = `conversation:${payload.roomId}`;

      await socket.join(roomName);

      ack({
        ok: true,
        conversation_id: payload.roomId,
        messages: messageUser,
      });
    } catch (error) {
  
      ack({
        ok: false,
        error: "JOIN FAILED",
      });
    }
  });

  socket.on("support:send", async (payload, ack) => {
    try {
      const text = payload.text?.trim();

      if (!text || text.length > 4000) {
        return ack({
          ok: false,
          error: "متن پیام معتبر نیست",
        });
      }

      const roomId = payload.roomId;
      const userId = socket.data.userId;
      const userType = socket.data.userType;

      if (!roomId) {
        return ack({
          ok: false,
          error: "ابتدا وارد گفتگو شوید",
        });
      }

      const hasAccess = await isAccessRoom_service(roomId, userId, userType);

      if (!hasAccess) {
        return ack({
          ok: false,
          error: "شما به این گفتگو دسترسی ندارید",
        });
      }

      const saved = await save_message_service(roomId, userId, userType, text);

      const message = {
        id: saved.id,
        conversationId: saved.conversationId,
        senderId: saved.senderId,
        senderType: saved.senderType,
        text: saved.text,
        createdAt: saved.createdAt.toISOString(),
      };

      await save_laste_messaage_service(roomId, message.id);
      const roomName = `conversation:${roomId}`;

      io.to(roomName).emit("support:new-message", message);

      ack({
        ok: true,
        message,
      });
    } catch (error) {
      ack({
        ok: false,
        error: "ارسال پیام انجام نشد",
      });
    }
  });
}
