import { Router } from "express";
import { notifications_controller } from "./notifications.controller";
import { imageUpload } from "../media/media.upload";


export const notificationsRouter = Router();

notificationsRouter.post("/admin/notifications/upload-image", imageUpload.single("image"),notifications_controller)















