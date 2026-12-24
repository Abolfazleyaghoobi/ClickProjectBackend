import { Router } from "express";
import {
  createRole_controller,
  deleteRole_controller,
  assignPermissionsToRole_controller,
  getAllRoles_controller,
  getRoleById_controller,
  updateRole_controller,
} from "./roles.controller";
import { authenticateAdmin, isAccessAdmin } from "../../shared/middlewares/isAdmin.middleware";

export const rolesRouter = Router();

// ایجاد رول جدید (مخصوص ادمین)
rolesRouter.post("/create", authenticateAdmin, isAccessAdmin, createRole_controller);

// ویرایش رول (مخصوص ادمین)
rolesRouter.patch("/update/:id", authenticateAdmin, isAccessAdmin, updateRole_controller);

// حذف رول (مخصوص ادمین)
rolesRouter.delete("/delete/:id", authenticateAdmin, isAccessAdmin, deleteRole_controller);

// دریافت لیست تمام رول‌ها (مخصوص ادمین)
rolesRouter.get("/getAll", authenticateAdmin, isAccessAdmin, getAllRoles_controller);

// دریافت یک رول با شناسه
rolesRouter.get("/get/:id", authenticateAdmin, isAccessAdmin, getRoleById_controller);
// اختصاص دادن یا ویرایش دسترسی‌های یک رول
rolesRouter.post("/:id/permissions", authenticateAdmin, isAccessAdmin, assignPermissionsToRole_controller);

