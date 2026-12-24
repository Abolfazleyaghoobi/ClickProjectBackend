import { AppError } from "../../shared/errors/app.error";
import { CreateRoleDTO, UpdateRoleDTO } from "./roles.validation";
import { roleRepository } from "./roles.repository";
import { permissionRepository } from "../permissions/permissions.repository";
import { In } from "typeorm";

/**
 * سرویس ایجاد رول جدید به همراه قابلیت انتساب همزمان دسترسی‌ها
 */
export const createRole_service = async (data: CreateRoleDTO) => {
  // بررسی اینکه رولی با این نام وجود نداشته باشد
  const existingRole = await roleRepository.findOne({
    where: { name: data.name },
  });

  if (existingRole) {
    throw new AppError("رولی با این نام قبلاً ثبت شده است", 400);
  }

  const { permissionIds, ...roleData } = data;
  const role = roleRepository.create(roleData);

  // اگر دسترسی‌هایی ارسال شده باشد، آن‌ها را پیدا کرده و متصل می‌کنیم
  if (permissionIds && permissionIds.length > 0) {
    const permissions = await permissionRepository.findBy({
      id: In(permissionIds),
    });

    if (permissions.length !== permissionIds.length) {
      throw new AppError("برخی از دسترسی‌های انتخاب شده معتبر نیستند", 400);
    }

    role.permissions = permissions;
  }

  await roleRepository.save(role);

  // برگرداندن رول همراه با دسترسی‌ها
  return await roleRepository.findOne({
    where: { id: role.id },
    relations: { permissions: true },
  });
};

/**
 * سرویس ویرایش رول و به‌روزرسانی دسترسی‌ها (در صورت ارسال)
 */
export const updateRole_service = async (id: string, data: UpdateRoleDTO) => {
  const role = await roleRepository.findOne({
    where: { id },
    relations: { permissions: true },
  });

  if (!role) {
    throw new AppError("رول مورد نظر یافت نشد", 404);
  }

  // اگر نام رول تغییر می‌کند، بررسی تکراری نبودن آن
  if (data.name && data.name !== role.name) {
    const existingRole = await roleRepository.findOne({
      where: { name: data.name },
    });
    if (existingRole) {
      throw new AppError("رولی با این نام قبلاً ثبت شده است", 400);
    }
  }

  const { permissionIds, ...roleData } = data;
  Object.assign(role, roleData);

  // اگر permissionIds ارسال شده باشد، دسترسی‌های رول به‌روزرسانی (همگام‌سازی) می‌شوند
  if (permissionIds !== undefined) {
    if (permissionIds.length > 0) {
      const permissions = await permissionRepository.findBy({
        id: In(permissionIds),
      });

      if (permissions.length !== permissionIds.length) {
        throw new AppError("برخی از دسترسی‌های انتخاب شده معتبر نیستند", 400);
      }
      role.permissions = permissions;
    } else {
      role.permissions = [];
    }
  }

  await roleRepository.save(role);

  return await roleRepository.findOne({
    where: { id: role.id },
    relations: { permissions: true },
  });
};


/**
 * سرویس حذف رول
 */
export const deleteRole_service = async (id: string) => {
  const role = await roleRepository.findOne({
    where: { id },
  });

  if (!role) {
    throw new AppError("رول مورد نظر یافت نشد", 404);
  }

  await roleRepository.remove(role);

  return { message: "رول با موفقیت حذف شد", id };
};

/**
 * سرویس دریافت لیست تمام رول‌ها به همراه دسترسی‌ها
 */
export const getAllRoles_service = async () => {
  const roles = await roleRepository.find({
    relations: { permissions: true },
    order: { createdAt: "DESC" },
  });
  return roles;
};

/**
 * سرویس دریافت یک رول با شناسه به همراه دسترسی‌ها
 */
export const getRoleById_service = async (id: string) => {
  const role = await roleRepository.findOne({
    where: { id },
    relations: { permissions: true },
  });

  if (!role) {
    throw new AppError("رول مورد نظر یافت نشد", 404);
  }

  return role;
};

/**
 * سرویس اختصاص دادن دسترسی‌ها به یک رول (مدیریت ارتباط چند به چند)
 */
export const assignPermissionsToRole_service = async (roleId: string, permissionIds: string[]) => {
  const role = await roleRepository.findOne({
    where: { id: roleId },
    relations: { permissions: true },
  });


  if (!role) {
    throw new AppError("رول مورد نظر یافت نشد", 404);
  }

  // پیدا کردن دسترسی‌ها از روی شناسه‌ها
  const permissions = await permissionRepository.findBy({
    id: In(permissionIds),
  });

  if (permissions.length !== permissionIds.length) {
    throw new AppError("برخی از دسترسی‌های انتخاب شده معتبر نیستند", 400);
  }

  // اختصاص دسترسی‌ها به رول
  role.permissions = permissions;
  await roleRepository.save(role);

  return role;
};

