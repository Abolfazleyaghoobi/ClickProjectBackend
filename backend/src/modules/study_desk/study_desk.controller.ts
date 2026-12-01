import { RequestHandler } from "express";
import { createStudyDeskSchema } from "./study_desk.validation";
import { studyDesk_Service } from "./study_desk.service";
import { ZodError } from "zod";
import { AppError } from "../../shared/errors/app.error";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";



export const createStudyDesk_controller:RequestHandler= async (req,res,next)=>{
try {
    const data =createStudyDeskSchema.parse(req.body)
    const result= await studyDesk_Service(data)
    res.status(201).json({
        status: "success",
        message: "Study Desk User created successfully",
        data: result,
    });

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
}
