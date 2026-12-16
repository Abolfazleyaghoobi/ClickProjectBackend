import { EntityManager } from "typeorm";
import { Admins } from "../../modules/admin/entity/admin.entity";
import { UserMentors } from "../../modules/admin/entity/user.admin.entity";
import {
  StepStatus,
  StudyDeskUser,
} from "../../modules/study_desk/entity/study_desk_user.entity";
import {
  ProjectStatus,
  StudyDeskConfernceReview,
} from "../../modules/study_desk/entity/StudyDeskConfernceReview.entity";
import { StudyDeskProjectReview } from "../../modules/study_desk/entity/StudyDeskProjectReview.entity";
import { AppError } from "../errors/app.error";
import { User } from "../../modules/users/entities/users.entity";
import { updateLeaderboardScore } from "../../modules/UserLeaderboard/leaderboard.service";

export const checkAndCompleteStudyDeskStep = async (
  studyDeskUserId: string,
  manager: EntityManager,
) => {
  const studyDeskUserRepo = manager.getRepository(StudyDeskUser);
  const adminRepo = manager.getRepository(Admins);
  const mentorRepo = manager.getRepository(UserMentors);
  const userRepo = manager.getRepository(User);

  const projectReviewRepo = manager.getRepository(StudyDeskProjectReview);
  const conferenceReviewRepo = manager.getRepository(StudyDeskConfernceReview);

  const studyDeskUser = await studyDeskUserRepo.findOne({
    where: { id: studyDeskUserId },
    relations: {
      user: true,
      projects: true,
      conferences: true,
    },
  });

  if (!studyDeskUser) {
    throw new AppError("StudyDeskUser not found", 404);
  }
  if (studyDeskUser.step_status === StepStatus.COMPLETED) {
    return true;
  }

  const [admins, mentors] = await Promise.all([
    adminRepo.find({ select: { id: true } }),
    mentorRepo.find({ select: { id: true } }),
  ]);

  const projects = studyDeskUser.projectRequired ? studyDeskUser.projects : [];

  const conferences = studyDeskUser.conferenceRequired
    ? studyDeskUser.conferences
    : [];

  if (studyDeskUser.projectRequired && !projects.length) return false;
  if (studyDeskUser.conferenceRequired && !conferences.length) return false;

  const checkReviews = async (
    items: { id: string }[],
    admins: Admins[],
    mentors: UserMentors[],
    repository: any,
    relation: "project" | "Conference",
  ) => {
    for (const item of items) {
      const reviews = await repository.find({
        where: {
          [relation]: { id: item.id },
        },
        relations: {
          admin: true,
          mentor: true,
        },
        order: {
          created_at: "DESC",
        },
      });

      for (const admin of admins) {
        const review = reviews.find((r: any) => r.admin?.id === admin.id);

        if (!review || review.status !== ProjectStatus.APPROVED) {
          return false;
        }
      }

      for (const mentor of mentors) {
        const review = reviews.find((r: any) => r.mentor?.id === mentor.id);

        if (!review || review.status !== ProjectStatus.APPROVED) {
          return false;
        }
      }

      for (const mentor of mentors) {
        const review = reviews.find((r: any) => r.mentor?.id === mentor.id);

        if (!review || review.status !== ProjectStatus.APPROVED) {
          return false;
        }
      }
    }

    return true;
  };

  const projectsApproved = await checkReviews(
    projects,
    admins,
    mentors,
    projectReviewRepo,
    "project",
  );

  const conferencesApproved = await checkReviews(
    conferences,
    admins,
    mentors,
    conferenceReviewRepo,
    "Conference",
  );

  if (!projectsApproved || !conferencesApproved) {
    return false;
  }

  studyDeskUser.step_status = StepStatus.COMPLETED;

  await studyDeskUserRepo.save(studyDeskUser);
  await userRepo.increment({ id: studyDeskUser.user.id }, "level", 1);
  await updateLeaderboardScore(studyDeskUser.user.id, manager);
  return true;
};
