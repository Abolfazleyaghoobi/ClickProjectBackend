import { Router } from "express";
import {
  addMentor_controller,
  loginAdmin_controller,
  showAllUsers_controller,
  updateMentorPassword_controller,
  deleteMentor_controller,
  updateMentorRole_controller,
  removeMentorRole_controller,
  showAllMentor_controller,
  logoutAdmin_controller,
  getCurrentAdminInfo_controller,
} from "./admin.controller";
import { authenticateAdmin, isAccessAdmin } from "../../shared/middlewares/isAdmin.middleware";

export const adminRouter = Router();

adminRouter.post("/auth/login", loginAdmin_controller);
adminRouter.post("/auth/logout",logoutAdmin_controller)
adminRouter.get("/show_all_users",authenticateAdmin, isAccessAdmin , showAllUsers_controller);
adminRouter.post("/add_mentor", authenticateAdmin, isAccessAdmin ,addMentor_controller);
adminRouter.patch("/update_mentor_password", authenticateAdmin, isAccessAdmin ,updateMentorPassword_controller);
adminRouter.delete("/delete_mentor/:id",authenticateAdmin, isAccessAdmin , deleteMentor_controller);
adminRouter.patch("/update_mentor_role",authenticateAdmin, isAccessAdmin , updateMentorRole_controller);
adminRouter.delete("/remove_mentor_role/:id",authenticateAdmin, isAccessAdmin , removeMentorRole_controller);
adminRouter.get("/me",authenticateAdmin, isAccessAdmin ,getCurrentAdminInfo_controller)
adminRouter.get("/show_all_mentor", authenticateAdmin, isAccessAdmin ,showAllMentor_controller);







