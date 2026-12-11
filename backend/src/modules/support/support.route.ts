import { Router } from "express";
import { get_conversation_controller, getUnread_controller } from "./support.controller";


export const supportRouter = Router();

// admin get all conversation
supportRouter.get('/get-conversation',get_conversation_controller)


// user get unread messages
supportRouter.get('/get-conversation',getUnread_controller)



