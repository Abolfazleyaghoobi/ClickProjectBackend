import { RequestHandler } from "express";
import { createPermissionSchema, updatePermissionSchema } from "./permissions.validation";
import {
  createPermission_service,
  deletePermission_service,
  getAllPermissions_service,
  getPermissionById_service,
  updatePermission_service,
} from "./permissions.service";
import { ZodError } from "zod";
import { AppError } from "../../shared/errors/app.error";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";

/**
 * کنترلر ایجاد دسترسی جدید توسط ادمین
 */
export const createPermission_controller: RequestHandler = async (req, res, next) => {
  try {
    const data = createPermissionSchema.parse(req.body);
    const result = await createPermission_service(data);
    res.status(201).json({
      message: "دسترسی با موفقیت ایجاد شد",
      data: result,
    });
  } catch (err) {
    if (err instanceof ZodError) {
      const zodERR = err.issues.map((issue: any) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));
      return next(new AppError("Validation failed", 400, { errors: zodERR }));
    }
    return next(mapDatabaseError(err));
  }
};

/**
 * کنترلر ویرایش دسترسی توسط ادمین
 */
export const updatePermission_controller: RequestHandler = async (req, res, next) => {
  try {
    const id = req.params.id as string;
    const data = updatePermissionSchema.parse(req.body);
    const result = await updatePermission_service(id, data);
    res.status(200).json({
      message: "دسترسی با موفقیت بروزرسانی شد",
      data: result,
    });
  } catch (err) {
    if (err instanceof ZodError) {
      const zodERR = err.issues.map((issue: any) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));
      return next(new AppError("Validation failed", 400, { errors: zodERR }));
    }
    return next(mapDatabaseError(err));
  }
};

/**
 * کنترلر حذف دسترسی توسط ادمین
 */
export const deletePermission_controller: RequestHandler = async (req, res, next) => {
  try {
    const id = req.params.id as string;
    const result = await deletePermission_service(id);
    res.status(200).json({
      message: "دسترسی با موفقیت حذف شد",
      data: result,
    });
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};

/**
 * کنترلر دریافت لیست تمام دسترسی‌ها
 */
export const getAllPermissions_controller: RequestHandler = async (req, res, next) => {
  try {
    const result = await getAllPermissions_service();
    res.status(200).json({
      message: "لیست دسترسی‌ها",
      data: result,
    });
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};

/**
 * کنترلر دریافت یک دسترسی مشخص با شناسه
 */
export const getPermissionById_controller: RequestHandler = async (req, res, next) => {
  try {
    const id = req.params.id as string;
    const result = await getPermissionById_service(id);
    res.status(200).json({
      message: "اطلاعات دسترسی",
      data: result,
    });
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};
