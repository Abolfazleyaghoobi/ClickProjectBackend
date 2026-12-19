import { RequestHandler } from "express";
import { CreateTransactionSchema } from "./payment.validatin";
import { createTransaction_service } from "./payment.service";
import { ZodError } from "zod";
import { AppError } from "../../shared/errors/app.error";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";




export const createTransaction_cotroller:RequestHandler= async (req,res,next)=>{
    try {
        const data= CreateTransactionSchema.parse(req.body);
         const files = req.files as {
        [fieldname: string]: Express.Multer.File[];
      };

      const result= await createTransaction_service(data,files)

      res.status(201).json({
        message:"Transaction created successfully",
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
