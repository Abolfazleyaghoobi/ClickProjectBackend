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

