import { AppDataSource } from "../../databases/data-source";
import { UserBan } from "./entity/user_ban.entity";

export const userBanRepository = AppDataSource.getRepository(UserBan);
