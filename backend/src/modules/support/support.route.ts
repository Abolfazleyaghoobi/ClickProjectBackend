import { Router } from "express";
import { get_conversation_controller, getUnread_controller } from "./support.controller";
import { authenticateAdmin, isAccessAdmin } from "../../shared/middlewares/isAdmin.middleware";


export const supportRouter = Router();

// admin get all conversation
supportRouter.get('/get-conversation',authenticateAdmin, isAccessAdmin ,get_conversation_controller)


// user get unread messages
supportRouter.get('/get-conversation',authenticateAdmin, isAccessAdmin ,getUnread_controller)



