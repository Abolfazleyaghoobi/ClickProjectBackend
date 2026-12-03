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
} from "typeorm";

import { StudyDeskUser } from "./study_desk_user.entity";
import { OneToMany } from "typeorm";
import { StudyDeskProjectAttachment } from "./study_desk_project_attachment.entity";
export enum ProjectStatus {
  PENDING = "pending",
  UNDER_REVIEW = "under-review",
  NEEDS_REVISION = "needs-revision",
  APPROVED = "approved",
}

@Entity("study_desk_projects")
@Check("CHK_project_rating", "rating IS NULL OR (rating >= 1 AND rating <= 10)")
@Index(["studyDeskUser"])
export class StudyDeskProject {
  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;

  // ارتباط با کاربر و Step
  @ManyToOne(() => StudyDeskUser, (studyDeskUser) => studyDeskUser.projects, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "study_desk_user_id" })
  studyDeskUser!: StudyDeskUser;

  // آدرس فایل پروژه
  @Column({
    type: "varchar",
    length: 500,
  })
  url!: string;

  // نمره پروژه توسط ادمین
  @Column({
    type: "tinyint",
    unsigned: true,
    nullable: true,
  })
  rating!: number | null;

  // وضعیت بررسی پروژه
  @Column({
    type: "enum",
    enum: ProjectStatus,
    default: ProjectStatus.PENDING,
  })
  status!: ProjectStatus;

  // توضیحات و بازخورد ادمین
  @Column({
    type: "text",
    nullable: true,
    name: "admin_message",
  })
  adminMessage!: string | null;
  @OneToMany(
    () => StudyDeskProjectAttachment,
    (attachment) => attachment.project,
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
