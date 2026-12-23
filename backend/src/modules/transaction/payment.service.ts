import { DeepPartial } from "typeorm";
import { AppDataSource } from "../../databases/data-source";
import { AppError } from "../../shared/errors/app.error";
import { NotificationRecipient } from "../notification/entity/notification_recipients.entity";
import { Notification } from "../notification/entity/notifications.entity";
import {
  AudienceType,
  NotificationContentBlock,
} from "../notification/notifications.dto";
import { create_notification_service } from "../notification/notifications.service";
import { User } from "../users/entities/users.entity";
import { usersRepository } from "../users/users.repository";
import { Transaction } from "./entity/payment.entity";
import { TransactionImage } from "./entity/transaction_image.entity";
import {
  createTransactionDto,
  TransactionStatus,
  TransactionType,
} from "./payment.dto";
import { transaction_repository } from "./payment.repository";
import { Admins } from "../admin/entity/admin.entity";

// admins

export const getAllTransaction_service = async () => {
  return await transaction_repository.find({
    relations: {
      images: true,
      user: {
        profile: true,
      },
    },
  });
};


export const acceptedTransaction_service = async (
  Tid: string,
  userId: string,
  statusT: TransactionStatus,
  message?: string,
) => {
  return AppDataSource.transaction(async (manager) => {
    const userRepo = manager.getRepository(User);
    const transactionRepo = manager.getRepository(Transaction);
    const notificationRepo = manager.getRepository(Notification);
    const recipientRepo = manager.getRepository(NotificationRecipient);

    // Find user
    const isUser = await userRepo.findOne({
      where: {
        id: userId,
      },
    });

    if (!isUser) {
      throw new AppError("user not found", 404);
    }

    // Find transaction
    const transaction = await transactionRepo.findOne({
      where: {
        id: Tid,
        user: {
          id: userId,
        },
      },
    });

    if (!transaction) {
      throw new AppError("transaction not found", 404);
    }

    if (transaction.status_transactin === TransactionStatus.APPROVED) {
      throw new AppError("transaction already accepted", 409);
    }

    // Update transaction status
    transaction.status_transactin = statusT;

    if (message) {
      transaction.message_admin = message;
    }

    await transactionRepo.save(transaction);

    // Update user balance
    if (statusT === TransactionStatus.APPROVED) {
      isUser.step_balance_green =
        transaction.step_blancs + isUser.step_balance_green;

      await userRepo.save(isUser);
    }

    // Prepare notification
    const content: DeepPartial<NotificationContentBlock>[] = [
      {
        type: "text",
        value: "alizadeh",
      },
    ];

    // Create notification
    const notification = notificationRepo.create({
      sender_name: "پشتیبانی",
      title: "موفق",
      content,
      audience_type: AudienceType.USER,
    });

    await notificationRepo.save(notification);

    // Create notification recipient
    const recipient = recipientRepo.create({
      user_id: isUser.id,
      notification_id: notification.id,
    });

    await recipientRepo.save(recipient);

    return transaction;
  });
};


export const Inventory_increase_by_admin_service = async (
  userID: string,
  adminID: string,
  status: TransactionStatus,
  blance: string,
  message?: string,
) => {
  return AppDataSource.transaction(async (manager) => {
    const userRepo = manager.getRepository(User);
    const transactionRepo = manager.getRepository(Transaction);
    const notification_rep = manager.getRepository(Notification);
    const user_rep = manager.getRepository(NotificationRecipient);
    const admin_rep = manager.getRepository(Admins);

    // Validate balance
    const amount = Number(blance);

    if (!Number.isFinite(amount) || amount <= 0) {
      throw new AppError("invalid balance", 400);
    }

    // Find user
    const isUser = await userRepo.findOne({
      where: {
        id: userID,
      },
    });

    if (!isUser) {
      throw new AppError("user not found", 404);
    }

    // Find admin
    const isAdmin = await admin_rep.findOne({
      where: {
        id: adminID,
      },
    });

    if (!isAdmin) {
      throw new AppError("admin not found", 404);
    }
  
    // Create transaction
    const transaction1 = await transactionRepo.save({
      user: isUser,
      step_blancs: amount,
      type: TransactionType.PURPLE,
      status_transactin: status,
      message_admin: message || null,
    });

    // Update user balance using the same transaction manager
    await manager.query(
      `UPDATE users
       SET step_balance_purple = step_balance_purple + ?,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [amount, userID],
    );

    // Prepare notification
    const content: DeepPartial<NotificationContentBlock>[] = [
      {
        type: "text",
        value: "عالی بود",
      },
    ];

    // Create notification
    const notification = notification_rep.create({
      sender_name: "ادمین",
      title: "موفق",
      content,
      audience_type: AudienceType.USER,
    });

    await notification_rep.save(notification);

    // Send notification to user
    const user_notif = user_rep.create({
      user_id: isUser.id,
      notification_id: notification.id,
    });

    await user_rep.save(user_notif);

    return transaction1;
  });
};

// users

export const createTransaction_service = async (
  data: createTransactionDto,
  files?: {
    transaction_image?: Express.Multer.File[];
  },
) => {
  return await AppDataSource.transaction(async (manager) => {
    const userRepo = manager.getRepository(User);
    const transactionRepo = manager.getRepository(Transaction);
    const transactionImageRepo = manager.getRepository(TransactionImage);
    const notification_rep = manager.getRepository(Notification);
    const user_rep = manager.getRepository(NotificationRecipient);

    // find user
    const isUser = await userRepo.findOne({
      where: { id: data.user_id },
      relations: {
        profile: true,
      },
    });

    if (!isUser) {
      throw new AppError("user not found", 404);
    }

    // create transaction
    const transaction = transactionRepo.create({
      user: isUser,
      step_blancs: +data.step_blancs,
      payment_blance: data.payment_blance,
      status_transactin: TransactionStatus.PENDING,
      type: TransactionType.GREEN,
    });

    const saveTransaction = await transactionRepo.save(transaction);

    // save transaction image
    const transaction_image = files?.transaction_image?.[0];

    if (transaction_image) {
      const tranImage = transactionImageRepo.create({
        image_url: `/upload/transactions/${transaction_image.filename}`,
        transaction: saveTransaction,
      });

      await transactionImageRepo.save(tranImage);
    }

    // prepare notification
    const content: DeepPartial<NotificationContentBlock>[] = [
      {
        type: "text",
        value: `
دانشجو ${isUser.profile?.display_name || isUser.username} عزیز!

ممنونیم که ما را برای آموزش انتخاب کردید، لطفا تا ۱۲ ساعت منتظر پاسخ تایید پرداخت از مدیریت بمانید، درصورتی که دچار مشکل شده‌اید از بخش پشتیبانی مشکل خود را مطرح کنید.

سپاس از توجه شما • مدیریت.`,
      },
    ];

    // add notification
    const notification = notification_rep.create({
      sender_name: "پشتیبانی",
      title: "خرید استپ",
      content,
      audience_type: AudienceType.USER,
    });

    await notification_rep.save(notification);

    // send notification to user
    const user_notif = user_rep.create({
      user_id: isUser.id,
      notification_id: notification.id,
    });

    await user_rep.save(user_notif);
  });
};

export const getTransactionsByUser_service = async (userId: string) => {
  const isExistUser = await usersRepository.findOne({ where: { id: userId } });
  if (!isExistUser) throw new AppError("user not found", 404);

  return await transaction_repository.find({
    where: { user: { id: userId } },
    relations: { images: true },
  });
};
