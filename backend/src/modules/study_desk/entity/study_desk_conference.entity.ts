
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

  // نمره ادمین
  @Column({
    type: "tinyint",
    unsigned: true,
    nullable: true,
  })
  rating!: number | null;

  // وضعیت بررسی
  @Column({
    type: "enum",
    enum: ConferenceStatus,
    default: ConferenceStatus.PENDING,
  })
  status!: ConferenceStatus;

  // توضیحات ادمین
  @Column({
    type: "text",
    nullable: true,
    name: "admin_message",
  })
  adminMessage!: string | null;

  // تصاویر ضمیمه ادمین
  @OneToMany(
    () => StudyDeskProjectAttachment,
    (attachment) => attachment.conference,
  )
  attachments!: StudyDeskProjectAttachment[];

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
