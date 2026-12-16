import { AppError } from "../../shared/errors/app.error";
import { mapDatabaseError } from "../../shared/middlewares/mapDatabaseError";
import { usersRepository } from "../users/users.repository";
import { LoginAdminDTO } from "./admin.dto";
import { adminRepository, mentorRepository } from "./admin.repository";
import { randomInt } from "node:crypto";
import { AdminRole } from "./entity/user.admin.entity";

export const loginAdmin_service = async (data: LoginAdminDTO) => {
  try {
    const admin = await adminRepository.findOne({
      where: {
        phone: data.phone,
        password: data.password,
      },
      withDeleted: true,
    });
    if(!admin){
        const mentor = await mentorRepository.findOne({
            where: {
                phone: data.phone,
                password: data.password,
            }
        })
        return mentor
    }
    return admin;
  } catch (error) {
    console.log("error", error);
    mapDatabaseError(error);
  }
};

export const showAllUser_service =async ()=>{
  const users= await usersRepository.find();
  return users;
}

export const addMentor_service = async (id:string) => {
  const findUser=await usersRepository.findOne({where:{id:id}});

  if(!findUser){
    throw new AppError("user not found",404)
  }

  const pass= randomInt(100000, 1000000).toString();

  const mentor= await mentorRepository.create({
    username:findUser.username,
    phone:findUser.phone,
    password:pass,
    role:AdminRole.TRAINEE_MENTOR,
    user:findUser

  })

  await mentorRepository.save(mentor);

  return mentor;
}


