import { z } from "zod";

export const CardCreateSchema = z.object({
  name: z
    .string()
    .min(3, "نام باید حداقل ۳ کاراکتر باشد")
    .max(100, "نام نباید بیشتر از ۱۰۰ کاراکتر باشد"),

  card_number: z
    .string()
    .regex(/^\d{16}$/, "شماره کارت باید دقیقاً ۱۶ رقم باشد"),
});

export const CardUpdateSchema = z.object({
  name: z
    .string()
    .min(3, "نام باید حداقل ۳ کاراکتر باشد")
    .max(100, "نام نباید بیشتر از ۱۰۰ کاراکتر باشد")
    .optional(),

  card_number: z
    .string()
    .regex(/^\d{16}$/, "شماره کارت باید دقیقاً ۱۶ رقم باشد")
    .optional(),
});