import { Router } from "express";
import {
  createStudyDesk_controller,
  getAllConferencesController,
  getAllProjectsController,
  getConferencesController,
  getProjectsController,
  reviewConferenceController,
  reviewProjectController,
  uploadArchiveController,
  uploadConferenceController,
} from "./study_desk.controller";
import { archiveUpload } from "../media/file.upload";
import { audioUpload } from "../media/audio.upload";
import { validateAudioContent } from "../media/validate-audio-content.middleware";
import {
  authenticateAdmin,
  isAccessAdmin,
} from "../../shared/middlewares/isAdmin.middleware";
import { imageUpload } from "../media/media.upload";

export const studyDeskRouter = Router();

studyDeskRouter.post("/add", createStudyDesk_controller);

studyDeskRouter.post(
  "/upload_file",
  archiveUpload.single("file"),
  uploadArchiveController,
);

studyDeskRouter.post("/steps/projects", getProjectsController);

studyDeskRouter.post(
  "/upload_conference",
  audioUpload.single("audio"),
  validateAudioContent,
  uploadConferenceController,
);

studyDeskRouter.post("/steps/conferences", getConferencesController);

// admin

// دریافت تمام پروژه‌ها برای داشبورد ادمین
studyDeskRouter.get(
  "/admin/projects",
  authenticateAdmin,
  isAccessAdmin,
  getAllProjectsController,
);

studyDeskRouter.post(
  "/admin/projects/:projectId/review",
  authenticateAdmin,
  isAccessAdmin,
  imageUpload.array("images", 10),
  reviewProjectController,
);

studyDeskRouter.get(
  "/admin/conferences",
  authenticateAdmin,
  isAccessAdmin,
  getAllConferencesController,
);

studyDeskRouter.post(
  "/admin/conferences/:conferenceId/review",
  authenticateAdmin,
  isAccessAdmin,
  reviewConferenceController,
);
