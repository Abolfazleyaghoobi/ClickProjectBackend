import { RequestHandler } from "express";
import { AppError } from "../../shared/errors/app.error";
import { createNotificationSchema, updateNotificationSchema } from "./notifications.validation";
import { ZodError } from "zod";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";
import { create_notification_service, delete_notification_by_id_service, get_all_notifications_service, get_all_notifications_user_service, get_notification_by_id_service, get_notification_by_id_user_service, update_notification_service } from "./notifications.service";
import { decodeToken } from "../../shared/utils/decode";
import { isPermissions } from "../../shared/utils/isPermissions";
import { PERMISSIONSMENTOR } from "../../shared/utils/permissions";

export const uploadIMG_notifications_controller: RequestHandler = async (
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
        image_url:`/upload/${file.filename}`
    })
  } catch (error:any) {
    return next(error)

  }

  res.send("hello wolrd!");
};

export const create_notifications_controller: RequestHandler = async (req,res,next)=>{

  try {
    const decode= decodeToken(req.cookies.admin_token)
    const data= createNotificationSchema.parse(req.body)
  

    const result = await create_notification_service(data,decode.id)

    res.status(201).json({
      message:"notification created successfully",
      data:result
    })


  } catch (err:any) {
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
}

export const get_notifications_controller: RequestHandler = async (req,res,next)=>{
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
        PERMISSIONSMENTOR.NOTIFICATION,
      );
  
      if (!resultPermission) {
        throw new AppError("دسترسی شما به این صفحه محدود شده است", 403);
      }
    const result = await get_all_notifications_service()

    res.status(201).json({
      message:"notification  successfully",
      data:result
    })


  } catch (err:any) {
      return next(err)
  }
}

export const get_notification_by_id_controller: RequestHandler = async (req,res,next)=>{
  try {
    const id = req.params.id
    if(typeof id !== 'string'){
      return next(new AppError("Invalid id",400))
    }
    const result = await get_notification_by_id_service(+id)

    res.status(201).json({
      message:"notification  successfully",
      data:result
    })


  } catch (err:any) {
      return next(err)
  }
}

export const delete_notification_by_id_controller: RequestHandler = async (req,res,next)=>{
  try {
    const id = req.params.id
    if(typeof id !== 'string'){
      return next(new AppError("Invalid id",400))
    }
    const result = await delete_notification_by_id_service(+id)

    res.status(201).json({
      message:"notification delete successfully",
    
    })


  } catch (err:any) {
      return next(err)
  }
}

export const update_notification_controller:RequestHandler= async (req,res,next)=>{
  try {
    const {notifID}= req.params;
    const data = updateNotificationSchema.parse(req.body);
    const result = await update_notification_service(+notifID,data)

    res.status(200).json({
      message:"notification update successfully",
      data:result
    })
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
}
// user

export const get_all_notification_user_controller: RequestHandler = async (req,res,next)=>{
  try {
    const {user_id} = req.body
    console.log('user_id', user_id)
    
    if(typeof user_id !== 'string'){
      return next(new AppError("Invalid id",400))
    } 

    const result = await get_all_notifications_user_service(user_id)

    res.status(200).json({
      message:"notification  successfully",
      data:result
    })

  } catch (error) {
    return next(error)
  }
}

export const get_notification_by_id_user_controller: RequestHandler = async (req,res,next)=>{
  try {
    const {user_id,id} = req.body
  
    if(typeof id !== 'string' && typeof user_id !== 'string'){
      return next(new AppError("Invalid id",400))
    }
    const result = await get_notification_by_id_user_service(user_id, id)
    console.log('result', result)

    res.status(201).json({
      message:"notification  successfully",
      data:result
    })


  } catch (err:any) {
      return next(err)
  }
}


