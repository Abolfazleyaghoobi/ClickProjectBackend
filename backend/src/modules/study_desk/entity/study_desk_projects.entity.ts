
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
  OneToMany,
} from "typeorm";

import { StudyDeskUser } from "./study_desk_user.entity";
import { StudyDeskProjectAttachment } from "./study_desk_project_attachment.entity";
import { StudyDeskProjectReview } from "./StudyDeskProjectReview.entity";


@Entity("study_desk_projects")
@Index(["studyDeskUser"])
export class StudyDeskProject {
  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;

  // ارتباط با کاربر و Step
  @ManyToOne(
    () => StudyDeskUser,
    (studyDeskUser) => studyDeskUser.projects,
    {
      onDelete: "CASCADE",
    },
  )
  @JoinColumn({ name: "study_desk_user_id" })
  studyDeskUser!: StudyDeskUser;

  // آدرس فایل پروژه
  @Column({
    type: "varchar",
    length: 500,
  })
  url!: string;

  // تصاویر ضمیمه‌شده به پروژه
  @OneToMany(
    () => StudyDeskProjectAttachment,
    (attachment) => attachment.project,
  )
  attachments!: StudyDeskProjectAttachment[];

  // تاریخچه ارزیابی‌های پروژه
  @OneToMany(
    () => StudyDeskProjectReview,
    (review) => review.project,
  )
  reviews!: StudyDeskProjectReview[];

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
