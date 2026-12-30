import { RequestHandler } from "express";
import { createStudyDeskSchema } from "./study_desk.validation";
import {
  getAllConferencesService,
  getAllProjectsService,
  getConferencesService,
  getProjectsService,
  reviewConferenceService,
  reviewProjectService,
  studyDesk_Service,
  uploadArchiveService,
  uploadConferenceService,
} from "./study_desk.service";
import { ZodError } from "zod";
import { AppError } from "../../shared/errors/app.error";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";

import { ConferenceStatus } from "./entity/study_desk_conference.entity";
import { ProjectStatus } from "./entity/StudyDeskProjectReview.entity";
import { decodeToken } from "../../shared/utils/decode";
import { isPermissions } from "../../shared/utils/isPermissions";
import { PERMISSIONSMENTOR } from "../../shared/utils/permissions";

export const createStudyDesk_controller: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const { type, isFree } = req.query;

    const data = createStudyDeskSchema.parse(req.body);
    if (type !== undefined) {
      if (typeof type !== "string") {
        throw new AppError("Invalid type", 400);
      }
    }
    if (typeof isFree !== "string") {
      throw new AppError("Invalid type", 400);
    }
    const result = await studyDesk_Service(data, type, isFree);
    res.status(201).json({
      status: "success",
      message: "Study Desk User created successfully",
      data: result,
    });
  } catch (err) {
    console.log('err', err)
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

export const uploadArchiveController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const { user_id, course_id, step_id } = req.body;

    const file = req.file;

    if (!user_id || !course_id || !step_id) {
      throw new AppError("شناسه کاربر و استیپ الزامی هستند", 400);
    }

    if (!file) {
      throw new AppError("لطفاً فایل پروژه را ارسال کنید", 400);
    }

    // در مرحله بعد Service را اینجا صدا می‌زنیم.

    const result = await uploadArchiveService(
      user_id,
      Number(step_id),
      file,
      course_id,
    );

    res.status(201).json({
      message: "پروژه با موفقیت آپلود شد",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getProjectsController: RequestHandler = async (req, res, next) => {
  try {
    const { user_id, step_id } = req.body;

    if (!user_id || !step_id) {
      throw new AppError("شناسه کاربر و استیپ الزامی هستند", 400);
    }
    const projects = await getProjectsService(user_id, Number(step_id));

    res.status(200).json({
      message: "پروژه‌ها با موفقیت دریافت شدند",
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

export const uploadConferenceController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const { user_id, course_id, step_id } = req.body;
    const file = req.file;

    if (!user_id || !course_id || !step_id) {
      throw new AppError("شناسه کاربر و استیپ الزامی هستند", 400);
    }

    if (!file) {
      throw new AppError("لطفاً فایل صوتی را ارسال کنید", 400);
    }

    const result = await uploadConferenceService(
      String(user_id),
      Number(step_id),
      file,
      course_id,
    );

    res.status(201).json({
      message: "کنفرانس با موفقیت ثبت شد",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getConferencesController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const { user_id, course_id, step_id } = req.body;
    if (!user_id || !course_id || !step_id) {
      throw new AppError("شناسه کاربر و استیپ الزامی هستند", 400);
    }

    const conferences = await getConferencesService(user_id, Number(step_id));

    res.status(200).json({
      message: "کنفرانس‌ها با موفقیت دریافت شدند",
      data: conferences,
    });
  } catch (error) {
    next(error);
  }
};

// admin

export const getAllProjectsController: RequestHandler = async (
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
      PERMISSIONSMENTOR.REVIEW,
    );

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const projects = await getAllProjectsService();

    res.status(200).json({
      success: true,
      message: "Projects retrieved successfully",
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};

export const reviewProjectController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const { id } = decodeToken(req.cookies.admin_token);

    if (!id) {
      throw new AppError("شما مجاز به این عملیات نیستید", 401);
    }
    const projectId = String(req.params.projectId);
    const { rating, status, adminMessage } = req.body;

    const files = req.files as Express.Multer.File[] | undefined;

    // اعتبارسنجی اولیه
    const parsedRating = Number(rating);

    if (
      !Number.isInteger(parsedRating) ||
      parsedRating < 1 ||
      parsedRating > 10
    ) {
      res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 10",
      });
      return;
    }

    if (!Object.values(ProjectStatus).includes(status)) {
      res.status(400).json({
        success: false,
        message: "Invalid project status",
      });
      return;
    }

    if (typeof adminMessage !== "string") {
      res.status(400).json({
        success: false,
        message: "Admin message is required",
      });
      return;
    }
    if (typeof id !== "string") {
      throw new AppError("wrong token", 401);
    }
    const result = await reviewProjectService({
      id,
      projectId,
      rating: parsedRating,
      status,
      adminMessage,
      files,
    });

    res.status(200).json({
      success: true,
      message: "Project reviewed successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllConferencesController: RequestHandler = async (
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
      PERMISSIONSMENTOR.REVIEW,
    );

    if (!resultPermission) {
      throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
    }
    const conferences = await getAllConferencesService();

    res.status(200).json({
      success: true,
      message: "Conferences retrieved successfully",
      data: conferences,
    });
  } catch (error) {
    next(error);
  }
};

export const reviewConferenceController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const { id } = decodeToken(req.cookies.admin_token);
    const conferenceId = String(req.params.conferenceId);

    const { rating, status, adminMessage } = req.body;

    const parsedRating = Number(rating);

    if (
      !Number.isInteger(parsedRating) ||
      parsedRating < 1 ||
      parsedRating > 10
    ) {
      res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 10",
      });
      return;
    }

    if (!Object.values(ConferenceStatus).includes(status)) {
      res.status(400).json({
        success: false,
        message: "Invalid conference status",
      });
      return;
    }

    if (typeof adminMessage !== "string") {
      res.status(400).json({
        success: false,
        message: "Admin message is required",
      });
      return;
    }

    const result = await reviewConferenceService({
      id,
      ConferenceId: conferenceId,
      rating: parsedRating,
      status,
      adminMessage,
    });

    res.status(200).json({
      success: true,
      message: "Conference reviewed successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
