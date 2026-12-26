import { Router } from "express";
import { authenticate } from "../../shared/middlewares/auth.middleware";
import {
  banUser_controller,
  unbanUser_controller,
  getAllBannedUsers_controller,
  getBanInfoByUserId_controller,
} from "./user_ban.controller";
import { authenticateAdmin, isAccessAdmin } from "../../shared/middlewares/isAdmin.middleware";

export const userBanRouter = Router();

// Ban a user (Admin only)
userBanRouter.post("/ban", authenticateAdmin, isAccessAdmin , banUser_controller);

// Unban a user (Admin only)
userBanRouter.post("/unban",authenticateAdmin, isAccessAdmin ,  unbanUser_controller);

// Get all banned users (Admin only)
userBanRouter.get("/banned-users",authenticateAdmin, isAccessAdmin , getAllBannedUsers_controller);

// Get ban info by user id (Admin only)
userBanRouter.get("/ban-info/:userId",authenticateAdmin, isAccessAdmin ,getBanInfoByUserId_controller);
