import { Router } from "express";
import { create_notifications_controller, delete_notification_by_id_controller, get_all_notification_user_controller, get_notification_by_id_controller, get_notification_by_id_user_controller, get_notifications_controller, update_notification_controller, uploadIMG_notifications_controller } from "./notifications.controller";
import { imageUpload } from "../media/media.upload";
import { authenticateAdmin, isAccessAdmin } from "../../shared/middlewares/isAdmin.middleware";


export const notificationsRouter = Router();

notificationsRouter.post("/admin/notifications/upload-image", authenticateAdmin,
  isAccessAdmin, imageUpload.single("image"),uploadIMG_notifications_controller)

notificationsRouter.post("/admin/notifications", authenticateAdmin,
  isAccessAdmin, create_notifications_controller)

notificationsRouter.get("/admin/notifications", authenticateAdmin,
  isAccessAdmin, get_notifications_controller)

notificationsRouter.get("/admin/notifications/:id",  authenticateAdmin,
  isAccessAdmin,get_notification_by_id_controller)

notificationsRouter.delete("/admin/notifications/:id",  authenticateAdmin,
  isAccessAdmin,delete_notification_by_id_controller)


  notificationsRouter.patch("/admin/notifications/:notifID",  authenticateAdmin,
  isAccessAdmin,update_notification_controller)

// user 
notificationsRouter.post("/user/notifications", get_all_notification_user_controller)


notificationsRouter.post("/user/notifications/detial", get_notification_by_id_user_controller)






    








