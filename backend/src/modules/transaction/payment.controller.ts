import { RequestHandler } from "express";
import { CreateTransactionSchema } from "./payment.validatin";
import {
  acceptedTransaction_service,
  createTransaction_service,
  getAllTransaction_service,
  getTransactionsByUser_service,
  Inventory_increase_by_admin_service,
} from "./payment.service";
import { ZodError } from "zod";
import { AppError } from "../../shared/errors/app.error";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";
import { decodeToken } from "../../shared/utils/decode";
import { PERMISSIONSMENTOR } from "../../shared/utils/permissions";
import { isPermissions } from "../../shared/utils/isPermissions";

// admins

export const getAllTransaction_controller: RequestHandler = async (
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
      PERMISSIONSMENTOR.PAYMENT,
    );

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const result = await getAllTransaction_service();
    res.status(200).json({
      data: result,
    });
  } catch (err) {
    if (err instanceof ZodError) {
      const zodERR = err.issues.map((issue: any) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return next(
        new AppError("Validation failed", 400, {
          errors: zodERR,
        }),
      );
    }

    return next(mapDatabaseError(err));
  }
};

export const acceptedTransaction_controller: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const { Tid, userId, statusT, message } = req.body;
    const result = await acceptedTransaction_service(
      Tid,
      userId,
      statusT,
      message,
    );
    res.status(200).json({
      data: result,
    });
  } catch (err) {
    if (err instanceof ZodError) {
      const zodERR = err.issues.map((issue: any) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return next(
        new AppError("Validation failed", 400, {
          errors: zodERR,
        }),
      );
    }

    return next(mapDatabaseError(err));
  }
};

export const Inventoryـincreaseـbyـadmin_controller: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const cookeId = req.cookies.admin_token;

    const adminID = decodeToken(cookeId);
    const { userID, status, blance, message } = req.body;

    const result = await Inventory_increase_by_admin_service(
      userID,
      adminID.id,
      status,
      blance,
      message,
    );

    res.status(200).json({
      data: "success",
    });
  } catch (err) {
    if (err instanceof ZodError) {
      const zodERR = err.issues.map((issue: any) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return next(
        new AppError("Validation failed", 400, {
          errors: zodERR,
        }),
      );
    }

    return next(mapDatabaseError(err));
  }
};

// users
export const createTransaction_cotroller: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const data = CreateTransactionSchema.parse(req.body);
    const files = req.files as {
      [fieldname: string]: Express.Multer.File[];
    };

    const result = await createTransaction_service(data, files);

    res.status(201).json({
      message: "Transaction created successfully",
      data: result,
    });
  } catch (err) {
    if (err instanceof ZodError) {
      const zodERR = err.issues.map((issue: any) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return next(
        new AppError("Validation failed", 400, {
          errors: zodERR,
        }),
      );
    }

    return next(mapDatabaseError(err));
  }
};

export const getTransactionByUser_controller: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const userId = req.params.userId as string;
    const result = await getTransactionsByUser_service(userId);
    res.status(200).json({
      message: "Transactions fetched successfully",
      data: result,
    });
  } catch (err) {
    if (err instanceof ZodError) {
      const zodERR = err.issues.map((issue: any) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return next(
        new AppError("Validation failed", 400, {
          errors: zodERR,
        }),
      );
    }

    return next(mapDatabaseError(err));
  }
};
