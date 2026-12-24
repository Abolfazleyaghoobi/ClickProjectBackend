import { z } from "zod";

// اسکیمای اعتبارسنجی ایجاد دسترسی (Permission)
export const createPermissionSchema = z.object({
  name: z
    .string()
    .min(2, "نام دسترسی باید حداقل ۲ کاراکتر باشد")
    .max(100, "نام دسترسی نباید بیشتر از ۱۰۰ کاراکتر باشد")
});

// اسکیمای اعتبارسنجی ویرایش دسترسی
export const updatePermissionSchema = z.object({
  name: z
    .string()
    .min(2, "نام دسترسی باید حداقل ۲ کاراکتر باشد")
    .max(100, "نام دسترسی نباید بیشتر از ۱۰۰ کاراکتر باشد")
    .optional()

});

export type CreatePermissionDTO = z.infer<typeof createPermissionSchema>;
export type UpdatePermissionDTO = z.infer<typeof updatePermissionSchema>;
