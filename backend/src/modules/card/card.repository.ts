import { AppDataSource } from "../../databases/data-source";
import { BankCard } from "./entity/card.entity";





export const create_card_repository= AppDataSource.getRepository(BankCard)