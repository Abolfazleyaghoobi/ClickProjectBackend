import { AppDataSource } from "../../databases/data-source";
import { Role } from "./entity/role.entity";

export const roleRepository = AppDataSource.getRepository(Role);
