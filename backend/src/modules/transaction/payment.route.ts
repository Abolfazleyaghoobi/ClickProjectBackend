import { Router } from "express";
import { authenticate } from "../../shared/middlewares/auth.middleware";
import { validateImageContent } from "../media/media.validation";
import {
  acceptedTransaction_controller,
  createTransaction_cotroller,
  getAllTransaction_controller,
  getTransactionByUser_controller,
  Inventoryـincreaseـbyـadmin_controller,
} from "./payment.controller";
import { imageUploadTransaction } from "../media/transaction.upload";
import {
  authenticateAdmin,
  isAccessAdmin,
} from "../../shared/middlewares/isAdmin.middleware";

export const transactionRouter = Router();

// admin

transactionRouter.get("/get_all_transaction", getAllTransaction_controller);

transactionRouter.post("/accepted", acceptedTransaction_controller);

transactionRouter.post("/add_blance_admin",Inventoryـincreaseـbyـadmin_controller)

// users
transactionRouter.post(
  "/create",
  authenticate,
  imageUploadTransaction.fields([{ name: "transaction_image", maxCount: 1 }]),
  createTransaction_cotroller,
);

transactionRouter.get(
  "/get_all_transaction/:userId",
  authenticate,
  getTransactionByUser_controller,
);
