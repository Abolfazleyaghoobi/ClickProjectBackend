import {
  adminRepository,
  mentorRepository,
} from "../../modules/admin/admin.repository";

import { AppError } from "../errors/app.error";



export const isPermissions = async (
  userID?: string,
  namePermissions?: string,
): Promise<boolean> => {
  const admin = await adminRepository.findOne({
    where: {
      id: userID,
    },
  });

  // ادمین دسترسی کامل دارد
  if (admin) {
    return true;
  }

  const isMentor = await mentorRepository.findOne({
    where: {
      id: userID,
    },
    relations: {
      role: {
        permissions: true,
      },
    },
  });

  if (!isMentor) {
    throw new AppError("mentor not found", 404);
  }

  const permissions = isMentor.role?.permissions ?? [];

  return permissions.some(
    (permission) => permission.name === namePermissions,
  );
};

