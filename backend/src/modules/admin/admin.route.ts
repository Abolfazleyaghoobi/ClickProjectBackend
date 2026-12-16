import { Router } from "express";
import { addMentor_controller, loginAdmin_controller, showAllUsers_controller } from "./admin.controller";

export const adminRouter = Router();



adminRouter.post("/auth/login", loginAdmin_controller);


adminRouter.get("/show_all_users",showAllUsers_controller)

adminRouter.post("/add_mentor", addMentor_controller)








