import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  Index,
  OneToMany,
  ManyToOne,
  JoinColumn,
  OneToOne,
} from "typeorm";
import { steps } from "../../courses/entity/step.entity";
import { User } from "../../users/entities/users.entity";
import { Course } from "../../courses/entity/courses.entity";

export enum StepStatus {
  ACTIVE = "active",
  COMPLETED = "completed",
  NEEDS_WORK = "needs-work",
  
}

@Entity("study_desk_users")
export class StudyDeskUser {
  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;
  // main column

  @OneToOne(() => steps, (step) => step.study_desk_user)
  @JoinColumn()
  steps!: steps;
  @ManyToOne(() => User, (user) => user.study_desk_users, {
    onDelete: "CASCADE",
  })
  user!: User;

  @OneToMany(() => Course, (course) => course.study_desk_user)
  course!: Course[];

  @Column({
    type: "boolean",
    default: false,
  })
  projectRequired!: boolean;

  @Column({
    type: "boolean",
    default: false,
  })
  conferenceRequired!: boolean;

  @Column({
    type: "boolean",
    default: true,
  })
  is_lock!: boolean;

  @Column({
    type: "enum",
    enum: StepStatus,
    default: StepStatus.ACTIVE,
  })
  step_status!: StepStatus;
  // main column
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

  @DeleteDateColumn({
    type: "datetime",
    name: "deleted_at",
    nullable: true,
  })
  deleted_at!: Date | null;
}
