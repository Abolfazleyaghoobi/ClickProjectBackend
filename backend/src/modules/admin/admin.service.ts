import { AppError } from "../../shared/errors/app.error";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";
import { usersRepository } from "../users/users.repository";
import { LoginAdminDTO } from "./admin.dto";
import { adminRepository, mentorRepository } from "./admin.repository";
import { roleRepository } from "../roles/roles.repository";
import { userBanRepository } from "../bans/user_ban.repository";
import { UserStatus } from "../users/entities/users.entity";
import { randomInt } from "node:crypto";
import { generatePassword } from "../../shared/utils/generatePass";


export const loginAdmin_service = async (data: LoginAdminDTO) => {
  try {
    const admin = await adminRepository.findOne({
      where: {
        phone: data.phone,
        password: data.password,
      },
      withDeleted: true,
    });
    if (!admin) {
      const mentor = await mentorRepository.findOne({
        where: {
          phone: data.phone,
          password: data.password,
        },
      });
      if (!mentor) {
        // Not an admin or mentor trying to login to admin panel -> Security ban!
        const user = await usersRepository.findOne({
          where: { phone: data.phone },
        });

        if (user) {
          user.status = UserStatus.BANNED;
          await usersRepository.save(user);

          let banRecord = await userBanRepository.findOne({
            where: { userId: user.id },
          });

          const banMessage = "شما به دلایل امنیتی، مسدود شده‌اید.";

          if (banRecord) {
            banRecord.message = banMessage;
          } else {
            banRecord = userBanRepository.create({
              userId: user.id,
              message: banMessage,
            });
          }
          await userBanRepository.save(banRecord);
        }

        throw new AppError("شما به دلایل امنیتی، مسدود شده‌اید.", 403);
      }
      return mentor;
    }
    return admin;
  } catch (error: any) {
    if (error instanceof AppError) {
      throw error;
    }
    throw new AppError(error.message || "خطا در ورود ادمین", 401);
  }
};

export const showAllUser_service = async () => {
  const users = await usersRepository.find();
  return users;
};

export const addMentor_service = async (userId: string, roleId?: string) => {
 


  const findUser = await usersRepository.findOne({ where: { id: userId } });

  if (!findUser) {
    throw new AppError("کاربر مورد نظر یافت نشد", 404);
  }

  const existingMentor = await mentorRepository.findOne({
    where: { phone: findUser.phone },
  });

  if (existingMentor) {
    throw new AppError("این کاربر از قبل به عنوان منتور ثبت شده است", 400);
  }
let roles;
if (Number(roleId)) {
    const role = await roleRepository.findOne({ where: { id: roleId } });
  if (!role) {
    throw new AppError("رول انتخابی از جدول رول‌ها یافت نشد", 404);
  }
  roles=role;
}

  // Generate 6-digit random password
  const pass = generatePassword().toString();

  const mentor = mentorRepository.create({
    username: findUser.username,
    phone: findUser.phone,
    password: pass,
   role:roles||undefined,
    user: findUser,
  });

  await mentorRepository.save(mentor);

  return {
    mentor,
    generatedPassword: pass,
  };
};

export const updateMentorPassword_service = async (mentorId: string) => {
  const mentor = await mentorRepository.findOne({ where: { id: mentorId } });
  if (!mentor) {
    throw new AppError("منتور یافت نشد", 404);
  }

  // Generate a new 6-digit random password automatically
 const pass = generatePassword().toString();

  mentor.password = pass;
  await mentorRepository.save(mentor);

  return {
    message: "رمز عبور منتور با موفقیت تغییر کرد",
    mentorId: mentor.id,
    newPassword: pass,
  };
};

export const deleteMentor_service = async (mentorId: string) => {
  const mentor = await mentorRepository.findOne({ where: { id: mentorId } });
  if (!mentor) {
    throw new AppError("منتور یافت نشد", 404);
  }

  await mentorRepository.remove(mentor);

  return {
    message: "منتور با موفقیت حذف شد",
    mentorId,
  };
};
export const updateMentorRole_service = async (mentorId: string, roleId: string) => {
  const mentor = await mentorRepository.findOne({
    where: { id: mentorId },
    relations: { role: true },
  });
  if (!mentor) {
    throw new AppError("منتور یافت نشد", 404);
  }

  if (!roleId) {
    throw new AppError("شناسه رول جدید الزامی است", 400);
  }

  const role = await roleRepository.findOne({ where: { id: roleId } });
  if (!role) {
    throw new AppError("رول مورد نظر در جدول رول‌ها یافت نشد", 404);
  }

  mentor.role = role;
  await mentorRepository.save(mentor);

  return {
    message: "رول منتور با موفقیت تغییر کرد",
    mentorId: mentor.id,
    role: {
      id: role.id,
      name: role.name,
      color: role.color,
    },
  };
};

export const removeMentorRole_service = async (mentorId: string) => {
  const mentor = await mentorRepository.findOne({ where: { id: mentorId } });
  if (!mentor) {
    throw new AppError("منتور یافت نشد", 404);
  }

  mentor.role = null as any;
  await mentorRepository.save(mentor);

  return {
    message: "رول منتور با موفقیت حذف شد",
    mentorId: mentor.id,
  };
};



export const showAllMentor_service= async ()=>{
  const mentors = await mentorRepository.find({
  
    relations: { role: true }
  })
  return mentors;
}


export const getCurrentAdminInfo_service = async (adminId: string) => {
  // First check if it's a main admin (Admins)
  const admin = await adminRepository.findOne({
    where: { id: adminId },
  });

  if (admin) {
    return {
      type: "admin",
      id: admin.id,
      username: admin.username,
      phone: admin.phone,
      role: admin.role,
      created_at: admin.created_at,
      updated_at: admin.updated_at,
    };
  }

  // Otherwise check if it's a mentor (UserMentors)
  const mentor = await mentorRepository.findOne({
    where: { id: adminId },
    relations: { role: true, user: true },
  });

  if (mentor) {
    return {
      type: "mentor",
      id: mentor.id,
      username: mentor.username,
      phone: mentor.phone,
      role: mentor.role || null,
      user: mentor.user ? {
        id: mentor.user.id,
        username: mentor.user.username,
        phone: mentor.user.phone,
        status: mentor.user.status,
      } : null,
      created_at: mentor.created_at,
      updated_at: mentor.updated_at,
    };
  }

  throw new AppError("کاربر یا ادمین مورد نظر یافت نشد", 404);
};



