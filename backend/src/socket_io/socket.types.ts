import { ISupportMessage } from "../modules/support/support.dto";

export type UserType = "user" | "support";

export interface MessageDTO {
  id: string;
  conversationId: string;
  senderId: string;
  senderType: UserType;
  text: string;
  createdAt: string;
}

export interface ClientToServerEvents {
  "support:join": (
    payload: { userId?: string },
    ack: (result: { ok: boolean; error?: string ,conversation_id?:string,messages?: any }) => void
  ) => void;

  "support:send": (
    payload: { text: string, roomId: string },
    ack: (result:
      | { ok: true; message?: MessageDTO }
      | { ok: false; error: string }
    ) => void
  ) => void;

  "support:joinAdmin": (
    payload: { roomId?: string },
    ack: (result: { ok: boolean; error?: string ,conversation_id?:string , messages?: any }) => void
  ) => void;
}

export interface ServerToClientEvents {
  "support:new-message": (message: MessageDTO) => void;
}

export interface SocketData {
  userId: string;
  userType: UserType;
  roomId: string;
  conversationId?: string;
}