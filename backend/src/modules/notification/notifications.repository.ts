import { AppDataSource } from "../../databases/data-source";
import { NotificationRecipient } from "./entity/notification_recipients.entity";
import { Notification } from "./entity/notifications.entity";
import { UserNotificationRead } from "./entity/user_notifications.entity";

export const notifications_repository= AppDataSource.getRepository(Notification)
export const s_user_notifications_repository= AppDataSource.getRepository(NotificationRecipient)
export const User_notifications_repository= AppDataSource.getRepository(UserNotificationRead)

