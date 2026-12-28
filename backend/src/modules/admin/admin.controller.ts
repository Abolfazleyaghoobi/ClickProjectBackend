import { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { LoginSchema } from "./admin.validation";
import { AppError } from "../../shared/errors/app.error";
import {
  addMentor_service,
  loginAdmin_service,
  showAllUser_service,
  updateMentorPassword_service,
  deleteMentor_service,
  updateMentorRole_service,
  removeMentorRole_service,
  showAllMentor_service,
  getCurrentAdminInfo_service,
} from "./admin.service";
import { generateToken } from "../../shared/utils/generateJWT";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";
import { ZodError } from "zod";
import { decodeToken } from "../../shared/utils/decode";
import { isPermissions } from "../../shared/utils/isPermissions";
import { PERMISSIONSMENTOR } from "../../shared/utils/permissions";

export const loginAdmin_controller: RequestHandler = async (req, res, next) => {
  try {
    const data = LoginSchema.parse(req.body);

    if (!data) {
      throw new AppError("Invalid username or email", 400);
    }
    const result = await loginAdmin_service(data);

    // Generate token
    const token = generateToken({
      id: result!.id,
      type: "support",
    });
    // Send cookie
    res.cookie("admin_token", token, {
      httpOnly: true,
      secure: false, // فقط محیط توسعه
      sameSite: "lax",
      path: "/",
      maxAge: 10080 * 60 * 1000, // 15 دقیقه
    });
    res.status(200).json(result);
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
export const logoutAdmin_controller: RequestHandler = async (req, res, next) => {
  try {
    res.clearCookie("admin_token", {
      httpOnly: true,
      secure: false, // فقط محیط توسعه
      sameSite: "lax",  
      path: "/",
    });

    res.status(200).json({
      success: true,
      message: "admin logout successfully",
    });
  } catch (err: any) {
    return next(mapDatabaseError(err));
  } 
}
export const showAllUsers_controller: RequestHandler = async (req, res, next) => {
  try {
    const result = await showAllUser_service();

    res.status(200).json(result);
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};

export const addMentor_controller: RequestHandler = async (req, res, next) => {
  try {
    const { userId ,roleId } = req.body;
   
    const idToUse = userId || req.body.id;
    if (!idToUse) {
      throw new AppError("شناسه کاربر الزامی است", 400);
    }
 
    const result = await addMentor_service(String(idToUse),String(roleId));

    res.status(201).json({
      message: "منتور با موفقیت ایجاد شد",
      result,
    });
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};

export const updateMentorPassword_controller: RequestHandler = async (req, res, next) => {
  try {
    const { mentorId } = req.body;
    const idToUse = mentorId || req.params.id || req.body.id;
    if (!idToUse) {
      throw new AppError("شناسه منتور الزامی است", 400);
    }
    const result = await updateMentorPassword_service(String(idToUse));

    res.status(200).json({
      message: "رمز عبور با موفقیت تغییر کرد",
      result,
    });
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};

export const deleteMentor_controller: RequestHandler = async (req, res, next) => {
  try {
    const mentorId = req.params.id;
    if (!mentorId) {
      throw new AppError("شناسه منتور الزامی است", 400);
    }
    const result = await deleteMentor_service(String(mentorId));

    res.status(200).json(result);
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};
export const updateMentorRole_controller: RequestHandler = async (req, res, next) => {
  try {
    const { mentorId, roleId } = req.body;
    if (!mentorId || !roleId) {
      throw new AppError("شناسه منتور و شناسه رول جدید الزامی هستند", 400);
    }
    const result = await updateMentorRole_service(String(mentorId), String(roleId));

    res.status(200).json({
      message: "رول منتور با موفقیت تغییر کرد",
      result,
    });
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};

export const removeMentorRole_controller: RequestHandler = async (req, res, next) => {
  try {
    const mentorId = req.params.id;
    if (!mentorId) {
      throw new AppError("شناسه منتور الزامی است", 400);
    }
    const result = await removeMentorRole_service(String(mentorId));

    res.status(200).json({
      message: "رول منتور با موفقیت حذف شد",
      result,
    });
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};




export const showAllMentor_controller: RequestHandler = async (req, res, next) => {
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
      PERMISSIONSMENTOR.SHOWMENROT,
    );

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const result = await showAllMentor_service();

    res.status(200).json({
      message: "لیست منتور ها",
      result,
    })
  } catch (error) {
    return next(mapDatabaseError(error));
  }
}

export const getCurrentAdminInfo_controller: RequestHandler = async (req, res, next) => {
  try {
    const token = req.cookies.admin_token;
    if (!token) {
      throw new AppError("توکن احراز هویت یافت نشد", 401);
    }
    const decode = jwt.decode(token);
    if (!decode || typeof decode === "string" || !decode.id) {
      throw new AppError("توکن نامعتبر است", 401);
    }

    const result = await getCurrentAdminInfo_service(String(decode.id));

    res.status(200).json({
      success: true,
      message: "اطلاعات ادمین/منتور با موفقیت دریافت شد",
      result,
    });
  } catch (err) {
    return next(mapDatabaseError(err));
  }
};
