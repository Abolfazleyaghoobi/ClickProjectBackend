
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from "typeorm";

import { StudyDeskProject } from "./study_desk_projects.entity";

@Entity("study_desk_project_attachments")
@Index(["project"])
export class StudyDeskProjectAttachment {
  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;

  // ارتباط تصویر با پروژه
  @ManyToOne(
    () => StudyDeskProject,
    (project) => project.attachments,
    {
      onDelete: "CASCADE",
    },
  )
  @JoinColumn({ name: "project_id" })
  project!: StudyDeskProject;

  // آدرس تصویر ضمیمه‌شده توسط ادمین
  @Column({
    type: "varchar",
    length: 500,
  })
  url!: string;

  @CreateDateColumn({
    type: "datetime",
    name: "created_at",
  })
  created_at!: Date;
}
