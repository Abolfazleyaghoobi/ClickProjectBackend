
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Check,
  Index,
  OneToMany,
} from "typeorm";

import { StudyDeskUser } from "./study_desk_user.entity";
import { StudyDeskProjectAttachment } from "./study_desk_project_attachment.entity";
import { StudyDeskConfernceReview } from "./StudyDeskConfernceReview.entity";


export enum ConferenceStatus {
  PENDING = "pending",
  UNDER_REVIEW = "under-review",
  NEEDS_REVISION = "needs-revision",
  APPROVED = "approved",
}

@Entity("study_desk_conferences")
@Check(
  "CHK_conference_rating",
  "rating IS NULL OR (rating >= 1 AND rating <= 10)",
)
@Index(["studyDeskUser"])
export class StudyDeskConference {
  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;

  @ManyToOne(
    () => StudyDeskUser,
    (studyDeskUser) => studyDeskUser.conferences,
    {
      onDelete: "CASCADE",
    },
  )
  @JoinColumn({ name: "study_desk_user_id" })
  studyDeskUser!: StudyDeskUser;

  // فایل صوتی کاربر
  @Column({
    type: "varchar",
    length: 500,
  })
  url!: string;

  
 @OneToMany(
    () => StudyDeskConfernceReview,
    (review) => review.Conference,
  )
  reviews!: StudyDeskConfernceReview[];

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
