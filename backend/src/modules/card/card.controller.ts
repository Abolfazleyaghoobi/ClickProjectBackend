import { RequestHandler } from "express";
import { CardCreateSchema, CardUpdateSchema } from "./card.validation";
import {
  create_card_service,
  update_card_service,
  get_all_cards_service,
} from "./card.service";
import { ZodError } from "zod";
import { AppError } from "../../shared/errors/app.error";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";
import { decodeToken } from "../../shared/utils/decode";
import { isPermissions } from "../../shared/utils/isPermissions";
import { PERMISSIONSMENTOR } from "../../shared/utils/permissions";

export const createCard_controller: RequestHandler = async (req, res, next) => {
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
      PERMISSIONSMENTOR.PAYMENT,
    );

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const data = CardCreateSchema.parse(req.body);
    const result = await create_card_service(data);
    res.status(201).json(result);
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

export const updateCard_controller: RequestHandler = async (req, res, next) => {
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
      PERMISSIONSMENTOR.PAYMENT,
    );

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const id = req.params.id as string;
    const data = CardUpdateSchema.parse(req.body);
    const result = await update_card_service(id, data);
    res.status(200).json(result);
  } catch (err) {
    if (err instanceof ZodError) {
      const zodERR = err.issues.map((issue: any) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return next(new AppError("Validation failed", 400, { errors: zodERR }));
    }

    if (err instanceof Error && err.message === "کارت مورد نظر یافت نشد") {
      return next(new AppError(err.message, 404));
    }

    return next(mapDatabaseError(err));
  }
};

export const getAllCards_controller: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const result = await get_all_cards_service();
    res.status(200).json({ data: result });
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};


//   req,
//   res,
//   next,
// ) => {
//   try {
//     const token = req.cookies.admin_token;
//     if (!token) {
//       throw new AppError("توکن احراز هویت یافت نشد", 401);
//     }
//     const decode = decodeToken(token);
//     if (!decode || !decode.id) {
//       throw new AppError("توکن نامعتبر است", 401);
//     }
//     const resultPermission = await isPermissions(
//       decode.id,
//       PERMISSIONSMENTOR.PAYMENT,
//     );

//     if (!resultPermission) {
//       throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
//     }
//     const result = await get_all_cards_service();
//     res.status(200).json({ data: result });
//   } catch (err) {
//     return next(mapDatabaseError(err));
//   }
// };