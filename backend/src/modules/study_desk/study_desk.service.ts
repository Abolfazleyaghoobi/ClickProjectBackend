import { In, Not } from "typeorm";
import { AppDataSource } from "../../databases/data-source";
import { AppError } from "../../shared/errors/app.error";
import { Course } from "../courses/entity/courses.entity";
import { isFree, steps } from "../courses/entity/step.entity";
import { User } from "../users/entities/users.entity";
import { StepStatus, StudyDeskUser } from "./entity/study_desk_user.entity";

import {
  createStudyDeskDto,
  ReviewConferenceData,
  ReviewProjectData,
} from "./study_desk.dto";
import { StudyDeskProject } from "./entity/study_desk_projects.entity";
import {
  ConferenceStatus,
  StudyDeskConference,
} from "./entity/study_desk_conference.entity";
import { StudyDeskProjectAttachment } from "./entity/study_desk_project_attachment.entity";
import {
  ProjectStatus,
  StudyDeskProjectReview,
} from "./entity/StudyDeskProjectReview.entity";
import { projectRepository } from "../users/users.repository";
import { AdminRole, Admins } from "../admin/entity/admin.entity";
import { StudyDeskConfernceReview } from "./entity/StudyDeskConfernceReview.entity";
import { checkAndCompleteStudyDeskStep } from "../../shared/utils/checkAnd";
import { UserMentors } from "../admin/entity/user.admin.entity";

export const studyDesk_Service = async (
  data: createStudyDeskDto,
  type?: string,
  isFree?: string,
) => {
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

    // Find course with all steps
    const course = await courseRepo.findOne({
      where: {
        id: data.course_id,
      },
      relations: {
        steps: true,
      },
    });

    if (!course) {
      throw new AppError("Course not found", 404);
    }

    const createdStudyDeskUsers: StudyDeskUser[] = [];

    // Loop through each requested step_id
    for (const stepId of data.step_ids) {
      // Check if any unfinished step currently exists within this specific course
      const unfinishedStep = await studyDeskUserRepo.findOne({
        where: {
          user: {
            id: String(data.user_id),
          },
          course: {
            id: data.course_id,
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

      // Check existing study desk user for this specific step
      const existingStudyDeskUser = await studyDeskUserRepo.findOne({
        where: {
          user: {
            id: String(data.user_id),
          },
          steps: {
            id: stepId,
          },
        },
      });

      if (existingStudyDeskUser) {
        throw new AppError(
          `Step User for step ${stepId} already completed or exists`,
          409,
        );
      }

      // Find selected step
      const selectedStep = course.steps.find((step) => step.id === stepId);

      if (!selectedStep) {
        throw new AppError(`Step ${stepId} not found in this course`, 404);
      }

      if (isFree === "yes") {
        const studyDesk = studyDeskUserRepo.create({
          user,
          course: [course],
          steps: selectedStep,
          projectRequired: Boolean(selectedStep.project_description),
          conferenceRequired: (selectedStep.Conference?.length ?? 0) > 0,
          step_blance_green: 0,
          step_blance_purple: 0,
        });
        const saved = await studyDeskUserRepo.save(studyDesk);
        createdStudyDeskUsers.push(saved);
      } else {
        // Deduct step balance from user for each step
        if (type === "green") {
          if (user.step_balance_green && user.step_balance_green > 0) {
            user.step_balance_green -= 1;
            await userRepo.save(user);
          } else {
            throw new AppError("You don't have enough green step balance", 400);
          }
        } else if (type === "purple") {
          if (user.step_balance_purple && user.step_balance_purple > 0) {
            user.step_balance_purple -= 1;
            await userRepo.save(user);
          } else {
            throw new AppError(
              "You don't have enough purple step balance",
              400,
            );
          }
        } else {
          throw new AppError(
            "Invalid or missing balance type (green or purple)",
            400,
          );
        }

        const studyDesk = studyDeskUserRepo.create({
          user,
          course: [course],
          steps: selectedStep,
          projectRequired: Boolean(selectedStep.project_description),
          conferenceRequired: (selectedStep.Conference?.length ?? 0) > 0,
          step_blance_green: type === "green" ? 1 : 0,
          step_blance_purple: type === "purple" ? 1 : 0,
        });

        const saved = await studyDeskUserRepo.save(studyDesk);
        createdStudyDeskUsers.push(saved);
      }
    }

    return createdStudyDeskUsers;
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
    },
  });

  if (!studyDeskUser) {
    throw new AppError("برای این استیپ دسترسی ندارید", 403);
  }

  // ذخیره پروژه
  const project = projectRepo.create({
    studyDeskUser,
    url: `/upload/archives/${file.filename}`,
  });

  return await projectRepo.save(project);
};

export const getProjectsService = async (userId: string, stepId: number) => {
  const studyDeskRepo = AppDataSource.getRepository(StudyDeskUser);

  const studyDeskUser = await studyDeskRepo.findOne({
    where: {
      user: { id: userId },
      steps: { id: stepId },
    },
    relations: {
      projects: {
        attachments: true,
        reviews: true,
      },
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
    },
  });

  if (!studyDeskUser) {
    throw new AppError("برای این استیپ دسترسی ندارید", 403);
  }

  // ذخیره کنفرانس
  const conference = conferenceRepo.create({
    studyDeskUser,
    url: `/upload/audio/${file.filename}`,
  });

  return await conferenceRepo.save(conference);
};

export const getConferencesService = async (userId: string, stepId: number) => {
  const studyDeskRepo = AppDataSource.getRepository(StudyDeskUser);

  const studyDeskUser = await studyDeskRepo.findOne({
    where: {
      user: { id: userId },
      steps: { id: stepId },
    },
    relations: {
      conferences: {
        reviews: true,
      },
    },
  });

  if (!studyDeskUser) {
    throw new AppError("برای این استیپ دسترسی ندارید", 403);
  }

  return studyDeskUser.conferences;
};

// admin

export const getAllProjectsService = async () => {
  const projectRepository = AppDataSource.getRepository(StudyDeskProject);

  const projects = await projectRepository.find({
    relations: {
      studyDeskUser: {
        user: true,
      },
      reviews: true,
      attachments: true,
    },
    order: {
      created_at: "DESC",
    },
  });
  const customResponse = projects.map((project) => ({
    user: {
      id: project.studyDeskUser.user.id,
      name: project.studyDeskUser.user.username,
      phone: project.studyDeskUser.user.phone,
      role: project.studyDeskUser.user.role,
    },
    reviews: project.reviews,
    attachments: project.attachments,

    id: project.id,
    url: project.url,

    created_at: project.created_at,
  }));

  return customResponse;
};

export const reviewProjectService = async (data: ReviewProjectData) => {
  return await AppDataSource.transaction(async (manager) => {
    const projectRepository = manager.getRepository(StudyDeskProject);
    const attachmentRepository = manager.getRepository(
      StudyDeskProjectAttachment,
    );
    const adminRep = manager.getRepository(Admins);
    const mentorRep = manager.getRepository(UserMentors);
    const projectReviewRepo = manager.getRepository(StudyDeskProjectReview);

    // تشخیص ادمین
    const admin = await adminRep.findOne({
      where: { id: data.id },
    });

    // تشخیص منتور
    let mentor: UserMentors | null = null;

    if (!admin) {
      mentor = await mentorRep.findOne({
        where: { id: data.id },
      });
    }

    if (!admin && !mentor) {
      throw new AppError("Reviewer not found", 404);
    }

    // پیدا کردن پروژه
    const project = await projectRepository.findOne({
      where: { id: data.projectId },
      relations: { studyDeskUser: true },
    });

    if (!project) {
      throw new AppError("Project not found", 404);
    }

    // پیدا کردن Review قبلی همین ارزیاب
    let review = await projectReviewRepo.findOne({
      where: admin
        ? {
            project: { id: project.id },
            admin: { id: admin.id },
          }
        : {
            project: { id: project.id },
            mentor: { id: mentor!.id },
          },
    });

    // اگر Review وجود نداشت، ایجاد شود
    if (!review) {
      review = projectReviewRepo.create({
        project,
      });
    }

    // ذخیره اطلاعات ارزیابی
    Object.assign(review, {
      admin: admin ?? null,
      mentor: mentor ?? null,
      rating: data.rating,
      nameAdmin: admin?.username ?? mentor?.username ?? "",
      status: data.status,
      adminMessage: data.adminMessage,
    });

    await projectReviewRepo.save(review);

    // ذخیره فایل‌های ضمیمه
    if (data.files?.length) {
      const attachments = data.files.map((file) =>
        attachmentRepository.create({
          project,
          url: `/upload/${file.filename}`,
        }),
      );

      await attachmentRepository.save(attachments);
    }

    // بررسی تکمیل مرحله آموزشی
    await checkAndCompleteStudyDeskStep(project.studyDeskUser.id, manager);

    return await projectRepository.findOne({
      where: { id: data.projectId },
      relations: {
        attachments: true,
        reviews: true,
      },
    });
  });
};

export const getAllConferencesService = async () => {
  const conferenceRepository = AppDataSource.getRepository(StudyDeskConference);

  const conferences = await conferenceRepository.find({
    relations: {
      studyDeskUser: {
        user: true,
      },
      reviews: true,
    },
    order: {
      created_at: "DESC",
    },
  });

  const customResponse = conferences.map((conference) => ({
    user: {
      id: conference.studyDeskUser.user.id,
      name: conference.studyDeskUser.user.username,
      phone: conference.studyDeskUser.user.phone,
      role: conference.studyDeskUser.user.role,
    },
    reviews: conference.reviews,
    id: conference.id,
    url: conference.url,
    created_at: conference.created_at,
  }));

  return customResponse;
};

export const reviewConferenceService = async (data: ReviewConferenceData) => {
  return await AppDataSource.transaction(async (manager) => {
    const conferenceRepo = manager.getRepository(StudyDeskConference);
    const adminRepo = manager.getRepository(Admins);
    const mentorRepo = manager.getRepository(UserMentors);
    const userRepo = manager.getRepository(User);
    const reviewRepo = manager.getRepository(StudyDeskConfernceReview);

    // پیدا کردن ارزیاب
    const admin = await adminRepo.findOne({
      where: { id: data.id },
    });

    let mentor: UserMentors | null = null;

    if (!admin) {
      mentor = await mentorRepo.findOne({
        where: { id: data.id },
      });
    }

    if (!admin && !mentor) {
      throw new AppError("Reviewer not found", 404);
    }

    // پیدا کردن کنفرانس
    const conference = await conferenceRepo.findOne({
      where: { id: data.ConferenceId },
      relations: { studyDeskUser: true },
    });

    if (!conference) {
      throw new AppError("Conference not found", 404);
    }

    // پیدا کردن Review قبلی همین ارزیاب
    let review = await reviewRepo.findOne({
      where: admin
        ? {
            Conference: { id: conference.id },
            admin: { id: admin.id },
          }
        : {
            Conference: { id: conference.id },
            mentor: { id: mentor!.id },
          },
    });

    // اگر Review وجود نداشت، بساز
    if (!review) {
      review = reviewRepo.create({
        Conference: conference,
      });
    }

    // ثبت اطلاعات ارزیابی
    Object.assign(review, {
      admin: admin ?? null,
      mentor: mentor ?? null,
      rating: data.rating,
      nameAdmin: admin?.username ?? mentor?.username ?? "",
      status: data.status,
      adminMessage: data.adminMessage,
    });

    await reviewRepo.save(review);

    // بررسی تکمیل مرحله آموزشی
    await checkAndCompleteStudyDeskStep(conference.studyDeskUser.id, manager);

    return await conferenceRepo.findOne({
      where: { id: conference.id },
      relations: { reviews: true },
    });
  });
};
