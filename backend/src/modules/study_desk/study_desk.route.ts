import { Router } from "express";
import { createStudyDesk_controller } from "./study_desk.controller";

export const studyDeskRouter = Router();

studyDeskRouter.post("/create", createStudyDesk_controller)



