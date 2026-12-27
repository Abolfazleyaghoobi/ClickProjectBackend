import { RequestHandler } from "express";
import { decodeToken } from "../../shared/utils/decode";
import { banUserSchema, unbanUserSchema } from "./user_ban.validation";
import {
  banUser_service,
  unbanUser_service,
  getAllBannedUsers_service,
  getBanInfoByUserId_service,
} from "./user_ban.service";
import { AppError } from "../../shared/errors/app.error";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";
import { isPermissions } from "../../shared/utils/isPermissions";
import { PERMISSIONSMENTOR } from "../../shared/utils/permissions";

export const banUser_controller: RequestHandler = async (req, res, next) => {
  try {
    const token =  req.cookies.admin_token;
    if (!token) {
      throw new AppError("توکن احراز هویت یافت نشد", 401);
    }
    const decode = decodeToken(token);
    if (!decode || !decode.id) {
      throw new AppError("توکن نامعتبر است", 401);
    }
    const resultPermission = await isPermissions(decode.id, PERMISSIONSMENTOR.BAN);
   
    if (!resultPermission) {
      throw new AppError("شما به این عملیات مسدودیت کردن  دسترسی ندارید", 403);
    }
    const data = banUserSchema.parse(req.body);
    const result = await banUser_service(data, decode.id);

    res.status(200).json({
      message: "کاربر با موفقیت بن شد",
      result,
    });
  } catch (error: any) {
    return next(mapDatabaseError(error));
  }
};

export const unbanUser_controller: RequestHandler = async (req, res, next) => {
  try {
    const token =req.cookies.admin_token;
    if (!token) {
      throw new AppError("توکن احراز هویت یافت نشد", 401);
    }
    const decode = decodeToken(token);
    if (!decode || !decode.id) {
      throw new AppError("توکن نامعتبر است", 401);
    }
const resultPermission = await isPermissions(decode.id, PERMISSIONSMENTOR.UNBAN);
   
    if (!resultPermission) {
      throw new AppError("شما به این عملیات رفع مسدودیت دسترسی ندارید", 403);
      }
    const data = unbanUserSchema.parse(req.body);
    const result = await unbanUser_service(data, decode.id);

    res.status(200).json(result);
  } catch (error: any) {
    return next(mapDatabaseError(error));
  }
};

export const getAllBannedUsers_controller: RequestHandler = async (req, res, next) => {
  try {
    const token = req.cookies.access_token || req.cookies.admin_token;
    if (!token) {
      throw new AppError("توکن احراز هویت یافت نشد", 401);
    }
    const decode = decodeToken(token);
    if (!decode || !decode.id) {
      throw new AppError("توکن نامعتبر است", 401);
    }

    const result = await getAllBannedUsers_service(decode.id);

    res.status(200).json({
      message: "لیست کاربران بن شده",
      result,
    });
  } catch (error: any) {
    return next(mapDatabaseError(error));
  }
};

export const getBanInfoByUserId_controller: RequestHandler = async (req, res, next) => {
  try {
    const token =  req.cookies.admin_token;
    if (!token) {
      throw new AppError("توکن احراز هویت یافت نشد", 401);
    }
    const decode = decodeToken(token);
    if (!decode || !decode.id) {
      throw new AppError("توکن نامعتبر است", 401);
    }

    const userId = String(req.params.userId);
    if (!userId) {
      throw new AppError("شناسه کاربر الزامی است", 400);
    }

    const result = await getBanInfoByUserId_service(userId,);

    res.status(200).json({
      message: "اطلاعات بن کاربر",
      result,
    });
  } catch (error: any) {
    return next(mapDatabaseError(error));
  }
};
