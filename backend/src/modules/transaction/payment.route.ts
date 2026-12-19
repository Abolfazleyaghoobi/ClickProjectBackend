import { Router } from "express";
import { authenticate } from "../../shared/middlewares/auth.middleware";
import { validateImageContent } from "../media/media.validation";
import { createTransaction_cotroller } from "./payment.controller";
import { imageUploadTransaction } from "../media/transaction.upload";

export const transactionRouter = Router();


transactionRouter.post("/create",authenticate,imageUploadTransaction.fields([
  { name: "transaction_image", maxCount: 1 }
]),createTransaction_cotroller)
