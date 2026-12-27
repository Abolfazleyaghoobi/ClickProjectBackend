import { RequestHandler } from "express";
import { assignPermissionsToRoleSchema } from "./role_permissions.validation";
import { createRoleSchema, updateRoleSchema } from "./roles.validation";
import {
  createRole_service,
  deleteRole_service,
  getAllRoles_service,
  getRoleById_service,
  updateRole_service,
  assignPermissionsToRole_service,
} from "./roles.service";
import { ZodError } from "zod";
import { AppError } from "../../shared/errors/app.error";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";
import { decodeToken } from "../../shared/utils/decode";
import { isPermissions } from "../../shared/utils/isPermissions";
import { PERMISSIONSMENTOR } from "../../shared/utils/permissions";

/**
 * کنترلر ایجاد رول جدید توسط ادمین
 */
export const createRole_controller: RequestHandler = async (req, res, next) => {
  try {
    const data = createRoleSchema.parse(req.body);
    const result = await createRole_service(data);
    res.status(201).json({
      message: "رول با موفقیت ایجاد شد",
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
 * کنترلر ویرایش رول توسط ادمین
 */
export const updateRole_controller: RequestHandler = async (req, res, next) => {
  try {
    const id = req.params.id as string;
    const data = updateRoleSchema.parse(req.body);
    const result = await updateRole_service(id, data);
    res.status(200).json({
      message: "رول با موفقیت بروزرسانی شد",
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
 * کنترلر حذف رول توسط ادمین
 */
export const deleteRole_controller: RequestHandler = async (req, res, next) => {
  try {
    const id = req.params.id as string;
    const result = await deleteRole_service(id);
    res.status(200).json({
      message: "رول با موفقیت حذف شد",
      data: result,
    });
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};

/**
 * کنترلر دریافت لیست تمام رول‌ها به همراه دسترسی‌ها
 */
export const getAllRoles_controller: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) {
      throw new AppError("توکن احراز هویت یافت نشد", 401);
    }
    const decode = decodeToken(token);
    if (!decode || !decode.id) {
      throw new AppError("توکن نامعتبر است", 401);
    }
    const resultPermission = await isPermissions(
      decode.id,
      PERMISSIONSMENTOR.ROLES,
    );

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const result = await getAllRoles_service();
    res.status(200).json({
      message: "لیست رول‌ها",
      data: result,
    });
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};

/**
 * کنترلر دریافت یک رول مشخص با شناسه به همراه دسترسی‌ها
 */
export const getRoleById_controller: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const id = req.params.id as string;
    const result = await getRoleById_service(id);
    res.status(200).json({
      message: "اطلاعات رول",
      data: result,
    });
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};

/**
 * کنترلر اختصاص دادن یا همگام‌سازی دسترسی‌ها به یک رول
 */
export const assignPermissionsToRole_controller: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const roleId = req.params.id as string;
    const { permissionIds } = assignPermissionsToRoleSchema.parse(req.body);
    const result = await assignPermissionsToRole_service(roleId, permissionIds);
    res.status(200).json({
      message: "دسترسی‌ها با موفقیت به رول اختصاص داده شدند",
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
