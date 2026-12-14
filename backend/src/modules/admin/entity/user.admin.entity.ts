import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToOne,
  JoinColumn,
  Index,
  OneToMany,
} from "typeorm";
import { User } from "../../users/entities/users.entity";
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

@Entity("UserMentors")
export class UserMentors {
  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;

  @Column({
    type: "varchar",
    length: 24,
    unique: true,
  })
  username!: string;

  @Column({
    type: "varchar",
    length: 11,
    unique: true,
  })
  phone!: string;

  @Column({
    type: "varchar",
    length: 255,
    select: false,
  })
  password!: string;

  @Column({
    type: "enum",
    enum: AdminRole,
    default: AdminRole.TRAINEE_MENTOR,
  })
  role!: AdminRole;

  @OneToOne(() => User, (user) => user.mentor, {
    nullable: false,
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "user_id" })
  user!: User;

  @OneToMany(() => StudyDeskProjectReview, (review) => review.mentor)
  reviews!: StudyDeskProjectReview[];


  @OneToMany(
  () => StudyDeskConfernceReview,
  (review) => review.mentor,
)
conferenceReviews!: StudyDeskConfernceReview[];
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
