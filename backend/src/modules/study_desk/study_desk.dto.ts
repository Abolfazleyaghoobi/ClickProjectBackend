import { ProjectStatus } from "./entity/StudyDeskProjectReview.entity";

export interface createStudyDeskDto {
  user_id: string;
  course_id: number;
  step_ids: number[];
}


export interface ReviewConferenceData {
   id: string;
  ConferenceId: string;
  rating: number;
  status: ProjectStatus;
  adminMessage: string;

}

export interface ReviewProjectData {
  id: string;
  projectId: string;
  rating: number;
  status: ProjectStatus;
  adminMessage: string;
  files?: Express.Multer.File[];
}