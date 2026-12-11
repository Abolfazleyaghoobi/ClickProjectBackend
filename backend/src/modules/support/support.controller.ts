import { RequestHandler } from "express";
import { getAllConversations_service, getUnreadMessagesUser_service } from "./support.service";
import { decodeToken } from "../../shared/utils/decode";



export const get_conversation_controller:RequestHandler= async (req,res,next)=>{
    try {
        const result = await getAllConversations_service();

        res.status(200).json(result)
    } catch (error) {
        console.log('error', error)
        
    }
}
 
export const getUnread_controller:RequestHandler= async (req,res,next)=>{
    try {
            const resultDecode = decodeToken(req.cookies.access_token);
        
        const result = await getUnreadMessagesUser_service(resultDecode.id)
        res.status(200).json(result)
    } catch (error) {
        
    }
}
