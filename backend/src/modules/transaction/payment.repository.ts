import { AppDataSource } from "../../databases/data-source";
import { Transaction } from "./entity/payment.entity";
import { TransactionImage } from "./entity/transaction_image.entity";



export const transaction_repository= AppDataSource.getRepository(Transaction);


export const transactionImage_repository = AppDataSource.getRepository(TransactionImage)