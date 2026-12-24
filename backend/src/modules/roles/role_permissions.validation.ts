import { z } from "zod";

// اسکیمای اختصاص دادن یا به‌روزرسانی دسترسی‌های رول
export const assignPermissionsToRoleSchema = z.object({
  permissionIds: z.array(z.string().min(1, "شناسه دسترسی نامعتبر است")).min(1, "حداقل یک دسترسی باید انتخاب شود"),
});

export type AssignPermissionsToRoleDTO = z.infer<typeof assignPermissionsToRoleSchema>;
