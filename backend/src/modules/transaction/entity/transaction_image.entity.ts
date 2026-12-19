import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  Index,
} from "typeorm";
import { Transaction } from "./payment.entity";



@Entity("transaction_images")
@Index("IDX_transaction_images_transaction_id", ["transaction"])
export class TransactionImage {
  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;

  @Column({
    type: "varchar",
    length: 500,
  })
  image_url!: string;

  @ManyToOne(
    () => Transaction,
    (transaction:any) => transaction.images,
    {
      onDelete: "CASCADE",
    }
  )
  transaction!: Transaction;

  @CreateDateColumn({
    type: "datetime",
    name: "created_at",
  })
  created_at!: Date;
}