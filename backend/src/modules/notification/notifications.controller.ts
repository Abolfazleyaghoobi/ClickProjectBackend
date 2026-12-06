import { RequestHandler } from "express";
import { AppError } from "../../shared/errors/app.error";

export const notifications_controller: RequestHandler = async (
  req,
  res,
  next,
) => {
  try {
    const file = req.file as Express.Multer.File;
    if (!file) {
      throw new AppError("image is not exist", 400);
    }
    res.status(201).json({
        image_url:`/uploads/${file.filename}`
    })
  } catch (error:any) {
    return next(error)

  }

  res.send("hello wolrd!");
};
