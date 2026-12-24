import { AppError } from "../../shared/errors/app.error";
import { CreatePermissionDTO, UpdatePermissionDTO } from "./permissions.validation";
import { permissionRepository } from "./permissions.repository";

/**
 * سرویس ایجاد دسترسی (Permission) جدید
 */
export const createPermission_service = async (data: CreatePermissionDTO) => {
  const existingPermission = await permissionRepository.findOne({
    where: { name: data.name },
  });

  if (existingPermission) {
    throw new AppError("دسترسی با این نام قبلاً ثبت شده است", 400);
  }

  const permission = permissionRepository.create(data);
  await permissionRepository.save(permission);

  return permission;
};

/**
 * سرویس ویرایش دسترسی
 */
export const updatePermission_service = async (id: string, data: UpdatePermissionDTO) => {
  const permission = await permissionRepository.findOne({
    where: { id },
  });

  if (!permission) {
    throw new AppError("دسترسی مورد نظر یافت نشد", 404);
  }

  if (data.name && data.name !== permission.name) {
    const existingPermission = await permissionRepository.findOne({
      where: { name: data.name },
    });
    if (existingPermission) {
      throw new AppError("دسترسی با این نام قبلاً ثبت شده است", 400);
    }
  }

  Object.assign(permission, data);
  await permissionRepository.save(permission);

  return permission;
};

/**
 * سرویس حذف دسترسی
 */
export const deletePermission_service = async (id: string) => {
  const permission = await permissionRepository.findOne({
    where: { id },
  });

  if (!permission) {
    throw new AppError("دسترسی مورد نظر یافت نشد", 404);
  }

  await permissionRepository.remove(permission);

  return { message: "دسترسی با موفقیت حذف شد", id };
};

/**
 * سرویس دریافت لیست تمام دسترسی‌ها
 */
export const getAllPermissions_service = async () => {
  const permissions = await permissionRepository.find({
    order: { createdAt: "DESC" },
  });
  return permissions;
};

/**
 * سرویس دریافت یک دسترسی با شناسه
 */
export const getPermissionById_service = async (id: string) => {
  const permission = await permissionRepository.findOne({
    where: { id },
  });

  if (!permission) {
    throw new AppError("دسترسی مورد نظر یافت نشد", 404);
  }

  return permission;
};
