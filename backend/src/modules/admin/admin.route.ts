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
} from "./admin.controller";

export const adminRouter = Router();

adminRouter.post("/auth/login", loginAdmin_controller);
adminRouter.post("/auth/logout",logoutAdmin_controller)
adminRouter.get("/show_all_users", showAllUsers_controller);
adminRouter.post("/add_mentor", addMentor_controller);
adminRouter.patch("/update_mentor_password", updateMentorPassword_controller);
adminRouter.delete("/delete_mentor/:id", deleteMentor_controller);
adminRouter.patch("/update_mentor_role", updateMentorRole_controller);
adminRouter.delete("/remove_mentor_role/:id", removeMentorRole_controller);

adminRouter.get("/show_all_mentor", showAllMentor_controller);







