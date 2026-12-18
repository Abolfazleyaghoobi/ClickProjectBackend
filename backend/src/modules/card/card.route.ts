import { Router } from "express"
import { createCard_controller, updateCard_controller, getAllCards_controller } from "./card.controller";


export const  cardRoute = Router();


cardRoute.post("/create",createCard_controller)
cardRoute.patch("/update/:id", updateCard_controller)
cardRoute.get("/", getAllCards_controller)



