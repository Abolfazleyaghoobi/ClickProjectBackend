import { z } from "zod";

// اسکیمای اعتبارسنجی ایجاد رول (به همراه امکان ارسال permissionIds)
export const createRoleSchema = z.object({
  name: z
    .string()
    .min(2, "نام رول باید حداقل ۲ کاراکتر باشد")
    .max(100, "نام رول نباید بیشتر از ۱۰۰ کاراکتر باشد"),
  color: z
    .string()
    .min(2, "عنوان رول باید حداقل ۲ کاراکتر باشد")
    .max(150, "عنوان رول نباید بیشتر از ۱۵۰ کاراکتر باشد")
    .optional(),
  description: z.string().max(500, "توضیحات نباید بیشتر از ۵۰۰ کاراکتر باشد").optional(),
  permissionIds: z.array(z.string().min(1, "شناسه دسترسی نامعتبر است")).optional(),
});

// اسکیمای اعتبارسنجی ویرایش رول
export const updateRoleSchema = z.object({
  name: z
    .string()
    .min(2, "نام رول باید حداقل ۲ کاراکتر باشد")
    .max(100, "نام رول نباید بیشتر از ۱۰۰ کاراکتر باشد")
    .optional(),
  color: z
    .string()
    .min(2, "عنوان رول باید حداقل ۲ کاراکتر باشد")
    .max(150, "عنوان رول نباید بیشتر از ۱۵۰ کاراکتر باشد")
    .optional(),

  permissionIds: z.array(z.string().min(1, "شناسه دسترسی نامعتبر است")).optional(),
});

export type CreateRoleDTO = z.infer<typeof createRoleSchema>;
export type UpdateRoleDTO = z.infer<typeof updateRoleSchema>;

