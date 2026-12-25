import { AppError } from "../../shared/errors/app.error";
import { usersRepository } from "../users/users.repository";
import { UserStatus, AdminRole } from "../users/entities/users.entity";
import { userBanRepository } from "./user_ban.repository";
import { BanUserDto, UnbanUserDto } from "./user_ban.dto";
import { adminRepository, mentorRepository } from "../admin/admin.repository";

export const banUser_service = async (data: BanUserDto, adminId: string) => {
  let admin;

  const adminFather = await adminRepository.findOneBy({ id: adminId });
  if (!adminFather) {
    admin = await mentorRepository.findOneBy({ id: adminId });
  }
  console.log("admin", admin);

  // Find target user
  const targetUser = await usersRepository.findOne({
    where: { id: data.userId },
  });

  if (!targetUser) {
    throw new AppError("کاربر مورد نظر یافت نشد", 404);
  }

  if (targetUser.status === UserStatus.BANNED) {
    throw new AppError("این کاربر از قبل بن شده است", 400);
  }

  // Update user status
  targetUser.status = UserStatus.BANNED;
  await usersRepository.save(targetUser);

  // Create or update ban record
  let banRecord = await userBanRepository.findOne({
    where: { userId: targetUser.id },
  });

  if (banRecord) {
    banRecord.message = data.message;
  } else {
    banRecord = userBanRepository.create({
      userId: targetUser.id,
      message: data.message,
      adminId: admin?.id || adminFather?.id,
    });
  }

  await userBanRepository.save(banRecord);

  return {
    user: {
      id: targetUser.id,
      username: targetUser.username,
      status: targetUser.status,
    },
    admin: {
      admin: admin?.username || adminFather?.phone,
    },
    ban: banRecord,
  };
};

export const unbanUser_service = async (
  data: UnbanUserDto,
  adminId: string,
) => {
  // Find target user
  const targetUser = await usersRepository.findOne({
    where: { id: data.userId },
  });

  if (!targetUser) {
    throw new AppError("کاربر مورد نظر یافت نشد", 404);
  }

  if (targetUser.status !== UserStatus.BANNED) {
    throw new AppError("این کاربر بن نیست", 400);
  }

  // Update user status
  targetUser.status = UserStatus.ACTIVE;
  await usersRepository.save(targetUser);

  // Remove ban record if exists
  const banRecord = await userBanRepository.findOne({
    where: { userId: targetUser.id },
  });

  if (banRecord) {
    await userBanRepository.remove(banRecord);
  }

  return {
    message: "کاربر با موفقیت از حالت بن خارج شد",
    user: {
      id: targetUser.id,
      username: targetUser.username,
      status: targetUser.status,
    },
  };
};

export const getAllBannedUsers_service = async (adminId: string) => {
  const bannedUsers = await userBanRepository.find({
    relations: {
      user: {
        profile: true,
      },
    },
  });

  return bannedUsers;
};

export const getBanInfoByUserId_service = async (userId: string) => {
  const banRecord = await userBanRepository.findOne({
    where: { userId },
    relations: {
      user: {
        profile: true,
      },
    },
  });

  if (!banRecord) {
    throw new AppError("اطلاعات بن برای این کاربر یافت نشد", 404);
  }
  let admin;
  if (typeof banRecord.adminId !== "string") {
    throw new AppError("اطلاعات بن برای این کاربر یافت نشد", 404);
  }
  const adminFather = await adminRepository.findOneBy({
    id: banRecord.adminId,
  });
  if (!adminFather) {
    admin = await mentorRepository.findOneBy({ id: banRecord.adminId });
  }

  return {
    admin: {
      admin: admin?.username || adminFather?.phone,
    },
    datail: banRecord,
  };
};
