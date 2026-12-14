import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  Index,
  OneToMany,
} from "typeorm";
import { StudyDeskProjectReview } from "../../study_desk/entity/StudyDeskProjectReview.entity";
import { StudyDeskConfernceReview } from "../../study_desk/entity/StudyDeskConfernceReview.entity";

export enum AdminRole {
  MENTOR_MANAGER = "mentor_manager",
  SENIOR_MENTOR = "senior_mentor",
  FIRST_CLASS_MENTOR = "first_class_mentor",
  SECOND_CLASS_MENTOR = "second_class_mentor",
  THIRD_CLASS_MENTOR = "third_class_mentor",
  TRAINEE_MENTOR = "trainee_mentor",
}

@Entity("admins")
@Index("UQ_admins_id", ["username"], {
  unique: true,
})
export class Admins {
  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;

  @Column({
    type: "varchar",
    length: 24,
    unique:true
  })
  username!: string;
  
  @Column({
      type:"varchar",
      length:11,
      unique:true
  })
  phone!: string;
 
  @Column({
      type:"varchar",
      length:6,
      unique:true
  })
  password!: string;
 
// ارزیابی پروژه‌ها توسط ادمین
@OneToMany(
  () => StudyDeskProjectReview,
  (review) => review.admin,
)
projectReviews!: StudyDeskProjectReview[];

// ارزیابی کنفرانس‌ها توسط ادمین
@OneToMany(
  () => StudyDeskConfernceReview,
  (review) => review.admin,
)
conferenceReviews!: StudyDeskConfernceReview[];

  @Column({
      type:"enum",
    enum: AdminRole,
    default: AdminRole.TRAINEE_MENTOR
  })
  role!:AdminRole;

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
