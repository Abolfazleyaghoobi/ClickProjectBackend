import { SupportConversation } from "./entity/support_conversations.entity";
import { SenderType } from "./entity/support_messages.entity";

export interface ISupportMessage {
  id: string;
  conversationId: string;
  senderType: SenderType;
  senderId: string;
  text: string;
  createdAt: Date;
  conversation?: SupportConversation;
}