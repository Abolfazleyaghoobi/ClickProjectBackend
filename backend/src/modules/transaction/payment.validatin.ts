import { z } from "zod";
import { TransactionType } from "./payment.dto";


export const CreateTransactionSchema = z.object({
  user_id: z
    .string()
    .min(1, "شناسه کاربر الزامی است"),

  type: z
    .enum(TransactionType),

  step_blancs: z
    .string()
    .regex(/^\d+$/, "مقدار امتیاز باید عدد صحیح باشد"),

  payment_blance: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, "مبلغ پرداختی معتبر نیست"),
});

