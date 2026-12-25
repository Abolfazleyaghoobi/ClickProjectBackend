import { z } from "zod";

export const banUserSchema = z.object({
  userId: z.string().min(1, "شناسه کاربر الزامی است"),
  message: z.string().min(3, "پیام یا دلیل بن باید حداقل ۳ کاراکتر باشد").max(1000, "پیام بن بیش از حد طولانی است"),
});

export const unbanUserSchema = z.object({
  userId: z.string().min(1, "شناسه کاربر الزامی است"),
});
