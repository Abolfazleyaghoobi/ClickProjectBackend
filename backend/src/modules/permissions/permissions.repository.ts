import { AppDataSource } from "../../databases/data-source";
import { Permission } from "./entity/permission.entity";

export const permissionRepository = AppDataSource.getRepository(Permission);
