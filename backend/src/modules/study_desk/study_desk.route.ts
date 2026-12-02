import { Router } from "express";
import { createStudyDesk_controller, getConferencesController, getProjectsController, uploadArchiveController, uploadConferenceController } from "./study_desk.controller";
import { archiveUpload } from "../media/file.upload";
import { audioUpload } from "../media/audio.upload";
import { validateAudioContent } from "../media/validate-audio-content.middleware";

export const studyDeskRouter = Router();

studyDeskRouter.post("/add", createStudyDesk_controller)

studyDeskRouter.post(
  "/upload_file",
  archiveUpload.single("file"),
  uploadArchiveController,
);

studyDeskRouter.post(
  "/steps/projects",
  getProjectsController,
);

studyDeskRouter.post(
  "/upload-conference",
  audioUpload.single("audio"),
  validateAudioContent,
  uploadConferenceController,
);

studyDeskRouter.get(
  "/steps/conferences",
  getConferencesController,
);