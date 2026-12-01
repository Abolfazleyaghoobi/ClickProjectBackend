import { AppDataSource } from "../../databases/data-source";
import { StudyDeskUser } from "./entity/study_desk_user.entity";



export const studyDesk_Repository = AppDataSource.getRepository(StudyDeskUser)
