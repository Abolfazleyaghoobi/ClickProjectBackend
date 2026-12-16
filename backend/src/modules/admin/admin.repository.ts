import { AppDataSource } from "../../databases/data-source";
import { Admins } from "./entity/admin.entity";
import { UserMentors } from "./entity/user.admin.entity";

export const adminRepository = AppDataSource.getRepository(Admins);

export const mentorRepository = AppDataSource.getRepository(UserMentors);



