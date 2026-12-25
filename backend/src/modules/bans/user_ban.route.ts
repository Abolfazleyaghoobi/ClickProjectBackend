import { Router } from "express";
import { authenticate } from "../../shared/middlewares/auth.middleware";
import {
  banUser_controller,
  unbanUser_controller,
  getAllBannedUsers_controller,
  getBanInfoByUserId_controller,
} from "./user_ban.controller";

export const userBanRouter = Router();

// Ban a user (Admin only)
userBanRouter.post("/ban",  banUser_controller);

// Unban a user (Admin only)
userBanRouter.post("/unban", authenticate, unbanUser_controller);

// Get all banned users (Admin only)
userBanRouter.get("/banned-users", getAllBannedUsers_controller);

// Get ban info by user id (Admin only)
userBanRouter.get("/ban-info/:userId", authenticate, getBanInfoByUserId_controller);
