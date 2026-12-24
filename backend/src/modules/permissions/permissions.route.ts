import { Router } from "express";
import {
  createPermission_controller,
  deletePermission_controller,
  getAllPermissions_controller,
  getPermissionById_controller,
  updatePermission_controller,
} from "./permissions.controller";
import { authenticateAdmin, isAccessAdmin } from "../../shared/middlewares/isAdmin.middleware";

export const permissionsRouter = Router();

// ایجاد دسترسی جدید (مخصوص ادمین)
permissionsRouter.post("/create", authenticateAdmin, isAccessAdmin, createPermission_controller);

// ویرایش دسترسی (مخصوص ادمین)
permissionsRouter.patch("/update/:id", authenticateAdmin, isAccessAdmin, updatePermission_controller);

// حذف دسترسی (مخصوص ادمین)
permissionsRouter.delete("/delete/:id", authenticateAdmin, isAccessAdmin, deletePermission_controller);

// دریافت لیست تمام دسترسی‌ها (مخصوص ادمین)
permissionsRouter.get("/getAll", authenticateAdmin, isAccessAdmin, getAllPermissions_controller);

// دریافت یک دسترسی با شناسه
permissionsRouter.get("/get/:id", authenticateAdmin, isAccessAdmin, getPermissionById_controller);
