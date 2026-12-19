import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  Index,
  OneToMany,
} from "typeorm";


import { TransactionStatus, TransactionType } from "../payment.dto";
import { User } from "../../users/entities/users.entity";
import { TransactionImage } from "./transaction_image.entity";



@Entity("transactions")
@Index("IDX_transactions_user_id", ["user"])
export class Transaction {

  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;

  @Column({
    type: "enum",
    enum: TransactionType
    ,
  })
  type!: TransactionType;

  @Column({
    type: "int",
    unsigned: true,
    default: 0,
  })
  step_blancs!: number;

  @Column({
    type: "decimal",
    precision: 15,
    scale: 2,
    default: 0,
  })
  payment_blance!: string;

  @Column({
    type: "enum",
    enum: TransactionStatus,
    default: TransactionStatus.PENDING,
  })
  status_transactin!: TransactionStatus;

  @Column({
    type: "text",
    nullable: true,
  })
  message_admin!: string | null;

  // هر تراکنش متعلق به یک کاربر است
  @ManyToOne(
    () => User,
    (user) => user.transactions,
    {
      onDelete: "CASCADE",
    }
  )
  user!: User;


  @OneToMany(
  () => TransactionImage,
  (image) => image.transaction
)
images!: TransactionImage[];
  @CreateDateColumn({
    type: "datetime",
    name: "created_at",
  })
  created_at!: Date;

  @UpdateDateColumn({
    type: "datetime",
    name: "updated_at",
  })
  updated_at!: Date;
}