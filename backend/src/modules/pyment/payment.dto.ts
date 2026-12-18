export enum TransactionType {
  GREEN = "greeb",
  PURPLE = "purple",
}

export enum TransactionStatus {
  PENDING = "pending",
  APPROVED = "approved",
  REJECTED = "rejected",
}


export interface createTransactionDto {
  user_id:string;
  type: TransactionType;
  step_blancs:string;
  payment_blance:string;
}

