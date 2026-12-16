import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
} from "typeorm";
import { User } from "../../users/entities/users.entity";

@Entity("user_leaderboards")
@Unique(["user"])
export class UserLeaderboard {
  @PrimaryGeneratedColumn("uuid") 
  id!: string;

  @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user!: User;

  @Column({ type: "int", default: 0 })
  weeklyScore!: number;

  @Column({ type: "varchar", length: 10 })
  weeklyPeriod!: string;

  @Column({ type: "int", default: 0 })
  monthlyScore!: number;

  @Column({ type: "varchar", length: 7 })
  monthlyPeriod!: string;

  @Column({ type: "int", default: 0 })
  yearlyScore!: number;

  @Column({ type: "varchar", length: 4 })
  yearlyPeriod!: string;

@CreateDateColumn({ type: "datetime" })
created_at!: Date;

@UpdateDateColumn({ type: "datetime" })
updated_at!: Date;
}