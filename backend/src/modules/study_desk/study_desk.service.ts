import { Not } from "typeorm";
import { AppDataSource } from "../../databases/data-source";
import { AppError } from "../../shared/errors/app.error";
import { Course } from "../courses/entity/courses.entity";
import { steps } from "../courses/entity/step.entity";
import { User } from "../users/entities/users.entity";
import { StepStatus, StudyDeskUser } from "./entity/study_desk_user.entity";

import { createStudyDeskDto } from "./study_desk.dto";
import { StudyDeskProject } from "./entity/study_desk_projects.entity";
import { StudyDeskConference } from "./entity/study_desk_conference.entity";

export const studyDesk_Service = async (data: createStudyDeskDto) => {
  return await AppDataSource.transaction(async (manager) => {
    const userRepo = manager.getRepository(User);
    const courseRepo = manager.getRepository(Course);
    const stepRepo = manager.getRepository(steps);
    const studyDeskUserRepo = manager.getRepository(StudyDeskUser);

    // Find user
    const user = await userRepo.findOne({
      where: {
        id: String(data.user_id),
      },
    });

    if (!user) {
      throw new AppError("User not found", 404);
    }
    if (user.step_balance <= 0) {
      throw new AppError("You don't have enough steps", 409);
    }
    // Find course
    const course = await courseRepo.findOne({
      where: {
        id: data.course_id,
        steps: {
          id: data.step_id,
        },
      },
      relations: {
        steps: true,
      },
    });

    if (!course) {
      throw new AppError("Course not found", 404);
    }
    const unfinishedStep = await studyDeskUserRepo.findOne({
      where: {
        user: {
          id: String(data.user_id),
        },
        step_status: Not(StepStatus.COMPLETED),
      },
    });

    if (unfinishedStep) {
      throw new AppError(
        "All previous steps must be completed before adding a new step",
        409,
      );
    }

    // Check existing study desk user
    const existingStudyDeskUser = await studyDeskUserRepo.findOne({
      where: {
        user: {
          id: String(data.user_id),
        },
        steps: {
          id: data.step_id,
        },
      },
    });

    if (existingStudyDeskUser) {
      throw new AppError("step User already exists", 409);
    }

    // Deduct step balance from user
    user.step_balance = user.step_balance - 1;
    await userRepo.save(user);
    // Create StudyDeskUser
    const selectedStep = course.steps.find((step) => step.id === data.step_id);

    if (!selectedStep) {
      throw new AppError("Step not found in this course", 404);
    }

    const studyDesk = studyDeskUserRepo.create({
      user,
      course: [course],
      steps: selectedStep,
      projectRequired: Boolean(selectedStep.project_description),
      conferenceRequired: (selectedStep.Conference?.length ?? 0) > 0,
    });

    return await studyDeskUserRepo.save(studyDesk);
  });
};


export const uploadArchiveService = async (
  userId: string,
  stepId: number,
  file: Express.Multer.File,
  courseId: number,
) => {
  const studyDeskRepo = AppDataSource.getRepository(StudyDeskUser);
  const projectRepo = AppDataSource.getRepository(StudyDeskProject);

  // بررسی تعلق Step به کاربر
  const studyDeskUser = await studyDeskRepo.findOne({
    where: {
      user: { id: userId },
      steps: { id: stepId },
      course: { id: courseId },
    },
  });

  if (!studyDeskUser) {
    throw new AppError("برای این استیپ دسترسی ندارید", 403);
  }

  // ذخیره پروژه
  const project = projectRepo.create({
    studyDeskUser,
    url: `/upload/archives/${file.filename}`,
    rating: null,
  });

  return await projectRepo.save(project);
};

export const getProjectsService = async (
  userId: string,
  stepId: number,
    courseId: number,
) => {
  const studyDeskRepo = AppDataSource.getRepository(StudyDeskUser);

  const studyDeskUser = await studyDeskRepo.findOne({
    where: {
      user: { id: userId },
      steps: { id: stepId },
      course: { id: courseId },
      
    },
    relations: {
      projects: true,
    },
  });

  if (!studyDeskUser) {
    throw new AppError("برای این استیپ دسترسی ندارید", 403);
  }

  return studyDeskUser.projects;
};



export const uploadConferenceService = async (
  userId: string,
  stepId: number,
  file: Express.Multer.File,
  courseId: number,
) => {
  const studyDeskRepo = AppDataSource.getRepository(StudyDeskUser);
  const conferenceRepo = AppDataSource.getRepository(StudyDeskConference);

  // بررسی دسترسی کاربر به Step
  const studyDeskUser = await studyDeskRepo.findOne({
    where: {
      user: { id: userId },
      steps: { id: stepId },
      course: { id: courseId },
    },
  });

  if (!studyDeskUser) {
    throw new AppError("برای این استیپ دسترسی ندارید", 403);
  }

  // ذخیره کنفرانس
  const conference = conferenceRepo.create({
    studyDeskUser,
    url: `/upload/audio/${file.filename}`,
    rating: null,
  });

  return await conferenceRepo.save(conference);
};



export const getConferencesService = async (
  userId: string,
  stepId: number,
  courseId: number,
) => {
  const studyDeskRepo = AppDataSource.getRepository(StudyDeskUser);

  const studyDeskUser = await studyDeskRepo.findOne({
    where: {
      user: { id: userId },
      steps: { id: stepId },
      course: { id: courseId },
    },
    relations: {
      conferences: true,
    },
  });

  if (!studyDeskUser) {
    throw new AppError("برای این استیپ دسترسی ندارید", 403);
  }

  return studyDeskUser.conferences;
};