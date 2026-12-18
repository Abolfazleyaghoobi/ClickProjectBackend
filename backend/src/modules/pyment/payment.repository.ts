import { AppDataSource } from "../../databases/data-source";
import { Transaction } from "./entity/payment.entity";



export const transaction_repository= AppDataSource.getRepository(Transaction);
