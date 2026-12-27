import { RequestHandler } from "express";
import {
  getAllConversations_service,
  getUnreadMessagesUser_service,
} from "./support.service";
import { decodeToken } from "../../shared/utils/decode";
import { AppError } from "../../shared/errors/app.error";
import { isPermissions } from "../../shared/utils/isPermissions";
import { PERMISSIONSMENTOR } from "../../shared/utils/permissions";

export const get_conversation_controller: RequestHandler = async (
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
      PERMISSIONSMENTOR.SUPPORT,
    );

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const result = await getAllConversations_service();

    res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
};

export const getUnread_controller: RequestHandler = async (req, res, next) => {
  try {
    const resultDecode = decodeToken(req.cookies.access_token);

    const result = await getUnreadMessagesUser_service(resultDecode.id);
    res.status(200).json(result);
  } catch (error) {}
};
