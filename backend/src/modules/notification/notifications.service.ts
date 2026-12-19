import { In } from "typeorm";
import { AppDataSource } from "../../databases/data-source";
import { AppError } from "../../shared/errors/app.error";
import { Admins } from "../admin/entity/admin.entity";
import { usersRepository } from "../users/users.repository";
import { NotificationRecipient } from "./entity/notification_recipients.entity";
import { Notification } from "./entity/notifications.entity";
import {
  AudienceType,
  CreateNotification,
  updateNotification,
} from "./notifications.dto";
import {
  notifications_repository,
  s_user_notifications_repository,
  User_notifications_repository,
} from "./notifications.repository";
import { User } from "../users/entities/users.entity";
import { UserNotificationRead } from "./entity/user_notifications.entity";

export const create_notification_service = async (
  data: CreateNotification,
  id: string,
) => {
  await AppDataSource.transaction(async (manager) => {
    const admin_rep = manager.getRepository(Admins);
    const notification_rep = manager.getRepository(Notification);
    const user_rep = manager.getRepository(NotificationRecipient);
    const isAdmin = await admin_rep.findOneBy({
      id,
    });

    if (!isAdmin) {
      throw new AppError("admin not found", 404);
    }

    const notification = await notification_rep.create({
      sender_name: data.sender_name,
      title: data.title,
      content: data.content,
      created_by: isAdmin.id,
      audience_type: data.audience_ids_user?.length
        ? AudienceType.USER
        : AudienceType.ALL,
    });
    await notification_rep.save(notification);

    const userIds = data.audience_ids_user ?? [];

    if (userIds.length > 0) {
      for (const userid of userIds) {
        const user = await usersRepository.findOneBy({
          id: userid,
        });

        if (!user) {
          throw new AppError("user not found", 404);
        }

        const user_notif = user_rep.create({
          user_id: userid,
          notification_id: notification.id,
        });

        await user_rep.save(user_notif);
      }
    }
    return notification;
  });
};

export const get_all_notifications_service = async () => {
  const notifications = await notifications_repository.find({
    where: {
      audience_type: In([AudienceType.ALL, AudienceType.USER]),
    },
    select: {
      id: true,
      title: true,
      audience_type: true,
    },
    relations: {
      recipients: {
        user: {
          profile: true,
        },
      },
    },
  });

  const custom_response = notifications.map((notification) => ({
    id: notification.id,
    title: notification.title,
    audience_type: notification.audience_type,
    users: notification.recipients.map(
      (recipient) => recipient.user.profile?.display_name,
    ),
  }));
  return custom_response;
};

export const get_notification_by_id_service = async (id: number) => {
  const notification = await notifications_repository.findOneBy({
    id,
  });
  if (!notification) {
    throw new AppError("notification not found", 404);
  }
  return notification;
};

export const delete_notification_by_id_service = async (id: number) => {
  const notification = await notifications_repository.delete(id);
  if (!notification) {
    throw new AppError("notification not found", 404);
  }
  return notification;
};

export const get_all_notifications_user_service = async (id: string) => {
  const isUser = await usersRepository.findOneBy({ id });
  if (!isUser) {
    throw new AppError("user not found", 404);
  }
  const s_user = await s_user_notifications_repository.find({
    where: { user_id: isUser.id },
    relations: {
      notification: true,
    },
  });
  const custom_response_user = s_user.map((notification) => ({
    id: notification.notification.id,
    type: notification.notification.title,
    audience_type: notification.notification.audience_type,
    is_read: notification.is_read,
  }));

  const notifications = await notifications_repository
    .createQueryBuilder("notification")
    .leftJoin("notification.recipients", "recipient")
    .where(
      `(
      notification.audience_type = :all
      AND notification.created_at >= :userCreatedAt
    )`,
      {
        all: AudienceType.ALL,
        userCreatedAt: isUser.created_at,
      },
    )
    .distinct(true)
    .orderBy("notification.created_at", "DESC")
    .getMany();

  const is_read_user_global_notif = await User_notifications_repository.find({
    where: {
      user_id: isUser.id,
      notification_id: In(notifications.map((notification) => notification.id)),
    },
  });

  const custom_response = {
    notifications: notifications.map((notification) => ({
      id: notification.id,
      type: notification.title,
      audience_type: notification.audience_type,
      is_read: is_read_user_global_notif.find(
        (notif) => notif.notification_id === notification.id,
      )
        ? true
        : false,
    })),
    user: custom_response_user || null,
  };

  return custom_response;
};
export const get_notification_by_id_user_service = async (
  id: string,
  idNotif: string,
) => {
  return await AppDataSource.transaction(async (manager) => {
    const notification_rep = manager.getRepository(Notification);
    const user_s = manager.getRepository(NotificationRecipient);
    const user_repo = manager.getRepository(User);
    const user_global_rep_notif = manager.getRepository(UserNotificationRead);
    const isUser = user_repo.findOneBy({ id: id });
    if (!isUser) {
      throw new AppError("User not found", 404);
    }
    const notification_user_s = await user_s.findOne({
      where: { user_id: id, notification_id: +idNotif },
      relations: {
        notification: true,
      },
    });
    if (!notification_user_s) {
      const notification = await notification_rep.findOneBy({
        id: +idNotif,
        audience_type: AudienceType.ALL,
      });
      if (!notification) {
        throw new AppError("Notification not found", 404);
      }
      const isUser_global_notif = await user_global_rep_notif.findOneBy({
        user_id: id,
        notification_id: +idNotif,
      });
      if (!isUser_global_notif) {
        const user_global_notif = await user_global_rep_notif.create({
          user_id: id,
          notification_id: +idNotif,
        });
        await user_global_rep_notif.save(user_global_notif);
      }
      return notification;
    }
    notification_user_s.is_read = true;
    notification_user_s.read_at = new Date();
    await user_s.save(notification_user_s);
    return notification_user_s;
  });
};

export const update_notification_service = async (
  id: number,
  data: updateNotification,
) => {
  const notif = await notifications_repository.findOneBy({ id: id });

  if (!notif) {
    throw new AppError("Project not found", 404);
  }

  Object.assign(notif, data);

  return await notifications_repository.save(notif);
};
