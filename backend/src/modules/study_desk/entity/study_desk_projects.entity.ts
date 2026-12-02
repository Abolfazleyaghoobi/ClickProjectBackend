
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

@Entity("study_desk_projects")
@Check(
  "CHK_project_rating",
  "rating IS NULL OR (rating >= 1 AND rating <= 10)",
)
@Index(["studyDeskUser"])
export class StudyDeskProject {
  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;

  // ارتباط با Step و کاربر از طریق StudyDeskUser
  @ManyToOne(
    () => StudyDeskUser,
    (studyDeskUser) => studyDeskUser.projects,
    {
      onDelete: "CASCADE",
    },
  )
  @JoinColumn({ name: "study_desk_user_id" })
  studyDeskUser!: StudyDeskUser;

  // آدرس فایل آپلود شده
  @Column({
    type: "varchar",
    length: 500,
  })
  url!: string;

  // امتیاز پروژه از 1 تا 10
  // تا قبل از ارزیابی، مقدار آن null است.
  @Column({
    type: "tinyint",
    unsigned: true,
    nullable: true,
  })
  rating!: number | null;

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
