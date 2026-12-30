import { RequestHandler } from "express";
import { pathCreateSchema, pathUpdateSchema } from "./path.validation";
import { AppError } from "../../shared/errors/app.error";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";
import { ZodError } from "zod";
import { getAllPath_service, pathCreate_service, pathDelete_service, pathUpdate_service } from "./path.service";
import { decodeToken } from "../../shared/utils/decode";
import { isPermissions } from "../../shared/utils/isPermissions";
import { PERMISSIONSMENTOR } from "../../shared/utils/permissions";

export const createPath_controller: RequestHandler = async (req, res, next) => {
  try {
    const files = req.files as {
      [fieldname: string]: Express.Multer.File[];
    };

    const image = files?.image_url?.[0];

    if (!image) {
      throw new AppError("تصویر ارسال نشده است", 400);
    }
    const data = pathCreateSchema.parse(req.body);
    const result = await pathCreate_service(data, files);
    res.status(201).json({ message: result });
  } catch (err: any) {
  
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

export const getAllPaths_controller: RequestHandler = async (req, res) => {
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
        PERMISSIONSMENTOR.PATH,
      );
  
      if (!resultPermission) {
        throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
      }
  const resutl = await getAllPath_service();
  res.status(200).json({ message:resutl });
};
export const getAllPathsForAdmin_controller: RequestHandler = async (req, res) => {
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
        PERMISSIONSMENTOR.PATH,
      );
  
      if (!resultPermission) {
        throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
      }
  const resutl = await getAllPath_service();
  res.status(200).json({ message:resutl });
};
// update path
export const updatePath_controller: RequestHandler = async (req, res, next) => {
  try {
    const files = req.files as {
      [fieldname: string]: Express.Multer.File[];
    };
  
    const id = Number(req.params.id);
  
    const data = pathUpdateSchema.parse(req.body);
    const result = await pathUpdate_service(id,data, files);
    res.status(201).json({ message: result });
  } catch (err: any) {
  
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




export const deletePath_controller: RequestHandler = async (req, res,next) => {
  try {
    const id = Number(req.params.id);
  
    const result = await pathDelete_service(id);
    res.status(200).json({ message: result });
  } catch (error:any) {
  throw new AppError(error, 500);
    
  }
};




