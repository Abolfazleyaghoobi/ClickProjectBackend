import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
} from "typeorm";
import { User } from "../../users/entities/users.entity";

@Entity("user_bans")
export class UserBan {
  @PrimaryGeneratedColumn({ type: "bigint", unsigned: true })
  id!: string;

  @Column({ type: "bigint", unsigned: true, unique: true })
  userId!: string;

  @Column({ type: "text" })
  message!: string;

  @Column({ type: "varchar",length:155, nullable: true ,default:"system"})
  adminId!: string | null;

  @OneToOne(() => User, (user) => user.ban, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user!: User;

  @CreateDateColumn({ type: "datetime", name: "created_at" })
  created_at!: Date;

  @UpdateDateColumn({ type: "datetime", name: "updated_at" })
  updated_at!: Date;
}
