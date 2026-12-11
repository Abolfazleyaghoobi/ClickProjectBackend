import { IsNull, Not } from "typeorm";
import { AppError } from "../../shared/errors/app.error";
import { usersRepository } from "../users/users.repository";
import { SenderType } from "./entity/support_messages.entity";

import {
  supportConversationRepository,
  supportMessageRepository,
} from "./support.repository";

export const create_room_service = async (userID: string) => {
  const isExistUser = await usersRepository.findOneBy({
    id: userID,
  });

  if (!isExistUser) {
    throw new AppError("user not found");
  }

  const isExistRoom = await supportConversationRepository.findOneBy({
    userId: isExistUser.id,
  });
  // create
  if (!isExistRoom) {
    const room = await supportConversationRepository.create({
      user: isExistUser,
      userId: isExistUser.id,
    });

    await supportConversationRepository.save(room);

    return room;
  }
  return isExistRoom;
};

export const isAccessRoom_service = async (
  roomID: string,
  userID: string,
  userType: "user" | "support",
) => {
  const accessRomm = await supportConversationRepository.findOneBy({
    id: roomID,
  });

  return accessRomm;
};

export const save_message_service = async (
  conversationId: string,
  senderId: string,
  senderType: "user" | "support",
  text: string,
) => {
  const saveMessage = supportMessageRepository.create({
    conversationId: String(conversationId),

    senderType: senderType === "user" ? SenderType.USER : SenderType.SUPPORT,

    senderId: String(senderId),

    text: text,
  });

  await supportMessageRepository.save(saveMessage);

  return saveMessage;
};

export const save_laste_messaage_service = async (
  id: string,
  messageId: string,
) => {
  const lastMessageConversation = await supportConversationRepository.findOne({
    where: {
      id,
    },
  });

  if (!lastMessageConversation) return;

  lastMessageConversation.lastMessageAt = new Date();
  lastMessageConversation.lastMessageId = messageId;

  await supportConversationRepository.save(lastMessageConversation);
};

export const userLastReadAt = async (
  conversationId: string,
  userId: string,
) => {
  await supportConversationRepository.update(
    {
      id: conversationId,
      userId,
    },
    {
      userLastReadAt: new Date(),
    },
  );
};


export const getAllmessageUser_service = async (
  conversationId: string,
  userId: string,
) => {
  const conversation = await supportConversationRepository.findOne({
    where: {
      id: conversationId,
      userId,
    },
  });

  if (!conversation) {
    throw new Error("Conversation not found");
  }

  const messages = await supportMessageRepository.find({
    where: {
      conversationId,
    },
    order: {
      createdAt: "ASC",
    },
  });

  if (messages.length === 0) return [];

  await userLastReadAt(conversationId, userId);

  return messages;
};
export const getUnreadMessagesUser_service = async (
userId: string,
) => {
const conversation = await supportConversationRepository.findOne({
where: {
userId,
},
});

if (!conversation) {
return { unreadCount: 0 };
}

const unreadCount = await supportMessageRepository
.createQueryBuilder("message")
.where("message.conversationId = \:conversationId", {
conversationId: conversation.id,
})
.andWhere("message.senderType = \:senderType", {
senderType: SenderType.SUPPORT,
})
.andWhere(`       message.createdAt > COALESCE(         :lastReadAt,         '1970-01-01 00:00:00'       )     `, {
lastReadAt: conversation.userLastReadAt,
})
.getCount();

return { unreadCount };
};

// admin
export const getAllConversations_service = async () => {
const conversations = await supportConversationRepository
  .createQueryBuilder("conversation")
  .leftJoinAndSelect("conversation.user", "user")
  .leftJoinAndSelect("user.profile", "profile")
  .where("conversation.lastMessageId IS NOT NULL")
  .addSelect(
    `CASE WHEN EXISTS (
      SELECT 1
      FROM support_messages message
      WHERE message.conversation_id = conversation.id
      AND message.sender_type = 'user'
      AND message.created_at > COALESCE(
        conversation.support_last_read_at,
        '1970-01-01 00:00:00'
      )
    ) THEN 1 ELSE 0 END`,
    "hasUnread",
  )
  .orderBy("hasUnread", "DESC")
  .addOrderBy("conversation.lastMessageAt", "DESC")
  .getMany();




  const totalConversations = await supportConversationRepository
    .createQueryBuilder("conversation")
    .where("conversation.lastMessageId IS NOT NULL")
    .getCount();

const unreadConversations = await supportConversationRepository
  .createQueryBuilder("conversation")
  .where("conversation.lastMessageId IS NOT NULL")
  .andWhere(`
    EXISTS (
      SELECT 1
      FROM support_messages message
      WHERE message.conversation_id = conversation.id
      AND message.sender_type = 'user'
      AND message.created_at > COALESCE(
        conversation.support_last_read_at,
        '1970-01-01 00:00:00'
      )
    )
  `)
  .getCount();
  return {
    totalConversations,
    unreadConversations,
    conversations,
  };
};
export const adminLastReadAt = async (id: string) => {
  const adminLastReadAt = await supportConversationRepository.findOne({
    where: {
      id,
    },
  });
  if (!adminLastReadAt) return;
  adminLastReadAt.supportLastReadAt = new Date();
  await supportConversationRepository.save(adminLastReadAt);
};
export const getConversationMessage_service = async (id: string) => {
  const con = await supportConversationRepository.findOne({ where: { id } });
  if (!con) return "no conversation";

  const messages = await supportMessageRepository.find({
    where: {
      conversationId: id,
    },
    order: {
      createdAt: "ASC",
    },
  });

  if (messages.length === 0) return "no messages";
  await adminLastReadAt(id);
  return messages;
};
