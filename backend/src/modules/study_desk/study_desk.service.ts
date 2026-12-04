import { In, Not } from "typeorm";
import { AppDataSource } from "../../databases/data-source";
import { AppError } from "../../shared/errors/app.error";
import { Course } from "../courses/entity/courses.entity";
import { steps } from "../courses/entity/step.entity";
import { User } from "../users/entities/users.entity";
import { StepStatus, StudyDeskUser } from "./entity/study_desk_user.entity";

import { createStudyDeskDto } from "./study_desk.dto";
import {  StudyDeskProject } from "./entity/study_desk_projects.entity";
import { ConferenceStatus, StudyDeskConference } from "./entity/study_desk_conference.entity";
import { StudyDeskProjectAttachment } from "./entity/study_desk_project_attachment.entity";
import { ProjectStatus, StudyDeskProjectReview } from "./entity/StudyDeskProjectReview.entity";
import { projectRepository } from "../users/users.repository";
import { AdminRole, Admins } from "../admin/entity/admin.entity";
import { StudyDeskConfernceReview } from "./entity/StudyDeskConfernceReview.entity";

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

export const getProjectsService = async (
  userId: string,
  stepId: number,
) => {
  const studyDeskRepo = AppDataSource.getRepository(StudyDeskUser);

const studyDeskUser = await studyDeskRepo.findOne({
  where: {
    user: { id: userId },
    steps: { id: stepId },
  },
  relations: {
    projects: {
      attachments:true,
      reviews:true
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



export const getConferencesService = async (
  userId: string,
  stepId: number,
 
) => {
  const studyDeskRepo = AppDataSource.getRepository(StudyDeskUser);


const studyDeskUser = await studyDeskRepo.findOne({
  where: {
    user: { id: userId },
    steps: { id: stepId },
  },
  relations: {
    conferences: {
      reviews:true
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
      reviews:true,
      attachments:true
    },
    order: {
      created_at: "DESC",
    },
  });
  const customResponse = projects.map((project) => ({
    user:{
      id: project.studyDeskUser.user.id,
      name: project.studyDeskUser.user.username,
      phone: project.studyDeskUser.user.phone,
      role: project.studyDeskUser.user.role,
   
    },
    reviews:project.reviews,
    attachments:project.attachments,
    
    id: project.id,
    url: project.url,
   
    created_at: project.created_at,
   
  }));

  return customResponse;
};




interface ReviewProjectData {
  id: string;
  projectId: string;
  rating: number;
  status: ProjectStatus;
  adminMessage: string;
  files?: Express.Multer.File[];
}

export const reviewProjectService = async (
  data: ReviewProjectData,
) => {
  return await AppDataSource.transaction(async (manager) => {
    const projectRepository = manager.getRepository(StudyDeskProject);
    const attachmentRepository = manager.getRepository(
      StudyDeskProjectAttachment,
    );
    const adminRep= manager.getRepository(Admins);
    const userRep= manager.getRepository(User);
const project_r_repository = manager.getRepository(StudyDeskProjectReview);
const dataAdmin={
  name:""
};
    const admin= await adminRep.findOne({
      where: {
        id: data.id,
      },
    })
  
    if (!admin) {
       const userAdmin= await userRep.findOne({
      where: {
        id: data.id,
        role:In([
          AdminRole.FIRST_CLASS_MENTOR,
          AdminRole.MENTOR_MANAGER,
          AdminRole.SECOND_CLASS_MENTOR,
          AdminRole.SENIOR_MENTOR,
          AdminRole.THIRD_CLASS_MENTOR,
          AdminRole.TRAINEE_MENTOR,
          

        ]),
      },
    })
    dataAdmin.name!=userAdmin?.username;
    }


    const project = await projectRepository.findOne({
      where: {
        id: data.projectId,
      },
    });

    if (!project) {
      throw new AppError("Project not found", 404);
    }
    
    // ثبت ارزیابی ادمین
    const result= await project_r_repository.create({
       project,
      rating: data.rating,
      nameAdmin:dataAdmin.name || admin?.phone,
      status: data.status,
      adminMessage: data.adminMessage,
    })
 

    await project_r_repository.save(result);

    // ثبت تصاویر ضمیمه
    if (data.files && data.files.length > 0) {
      const attachments = data.files.map((file) =>
        attachmentRepository.create({
          project,
          url: `/upload/${file.filename}`,
        }),
      );

      await attachmentRepository.save(attachments);
    }

    return await projectRepository.findOne({
      where: {
        id: data.projectId,
      },
      relations: {
        attachments: true,
      },
    });
  });
};





export const getAllConferencesService = async () => {
  const conferenceRepository =
    AppDataSource.getRepository(StudyDeskConference);

  const conferences = await conferenceRepository.find({
    relations: {
      studyDeskUser: {
        user: true,
      },
      reviews:true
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
    reviews:conference.reviews,
    id: conference.id,
    url: conference.url,
    created_at: conference.created_at,
  }));

  return customResponse;
};






interface ReviewConferenceData {
   id: string;
  ConferenceId: string;
  rating: number;
  status: ProjectStatus;
  adminMessage: string;

}

export const reviewConferenceService = async (
  data: ReviewConferenceData,
) => {
  return await AppDataSource.transaction(async (manager) => {
    const conferenceRepository = manager.getRepository(StudyDeskConference);
  
    const adminRep= manager.getRepository(Admins);
    const userRep= manager.getRepository(User);
const conference_r_repository = manager.getRepository(StudyDeskConfernceReview);
const dataAdmin={
  name:""
};
    const admin= await adminRep.findOne({
      where: {
        id: data.id,
      },
    })
  
    if (!admin) {
       const userAdmin= await userRep.findOne({
      where: {
        id: data.id,
        role:In([
          AdminRole.FIRST_CLASS_MENTOR,
          AdminRole.MENTOR_MANAGER,
          AdminRole.SECOND_CLASS_MENTOR,
          AdminRole.SENIOR_MENTOR,
          AdminRole.THIRD_CLASS_MENTOR,
          AdminRole.TRAINEE_MENTOR,
          

        ]),
      },
    })
    dataAdmin.name!=userAdmin?.username;
    }


    const confernce = await conferenceRepository.findOne({
      where: {
        id: data.ConferenceId,
      },
    });

    if (!confernce) {
      throw new AppError("confernce not found", 404);
    }
    
    // ثبت ارزیابی ادمین
    const result= await conference_r_repository.create({
       Conference: confernce,
      rating: data.rating,
      nameAdmin:dataAdmin.name || admin?.phone,
      status: data.status,
      adminMessage: data.adminMessage,
    })
 

    await conference_r_repository.save(result);

  

    return await conferenceRepository.findOne({
      where: {
        id: data.ConferenceId,
      },
      relations: {
        reviews:true
      },
    });
  });
};
