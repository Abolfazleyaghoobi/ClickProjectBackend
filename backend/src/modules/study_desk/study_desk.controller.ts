import { RequestHandler } from "express";
import { createStudyDeskSchema } from "./study_desk.validation";
import { getConferencesService, getProjectsService, studyDesk_Service, uploadArchiveService, uploadConferenceService } from "./study_desk.service";
import { ZodError } from "zod";
import { AppError } from "../../shared/errors/app.error";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";

export const createStudyDesk_controller: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const data = createStudyDeskSchema.parse(req.body);
    const result = await studyDesk_Service(data);
    res.status(201).json({
      status: "success",
      message: "Study Desk User created successfully",
      data: result,
    });
  } catch (err) {
    console.log("err", err);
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

    if (!user_id || !course_id|| !step_id) {
      throw new AppError("شناسه کاربر و استیپ الزامی هستند", 400);
    }

    if (!file) {
      throw new AppError("لطفاً فایل پروژه را ارسال کنید", 400);
    }

    // در مرحله بعد Service را اینجا صدا می‌زنیم.

    const result = await uploadArchiveService(user_id, Number(step_id), file, course_id);

    res.status(201).json({
      message: "پروژه با موفقیت آپلود شد",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getProjectsController: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
  const { user_id, course_id, step_id } = req.body;
  
 if (!user_id || !course_id|| !step_id) {
      throw new AppError("شناسه کاربر و استیپ الزامی هستند", 400);
    }
    const projects = await getProjectsService(
   
     user_id, Number(step_id), course_id

    );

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

     if (!user_id || !course_id|| !step_id) {
      throw new AppError("شناسه کاربر و استیپ الزامی هستند", 400);
    }


    if (!file) {
      throw new AppError("لطفاً فایل صوتی را ارسال کنید", 400);
    }

    const result = await uploadConferenceService(
      String(user_id),
      Number(step_id),
      file,
      course_id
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
     if (!user_id || !course_id|| !step_id) {
      throw new AppError("شناسه کاربر و استیپ الزامی هستند", 400);
    }


    const conferences = await getConferencesService(
      user_id,
      Number(step_id),
      course_id
    );

    res.status(200).json({
      message: "کنفرانس‌ها با موفقیت دریافت شدند",
      data: conferences,
    });
  } catch (error) {
    next(error);
  }
};

