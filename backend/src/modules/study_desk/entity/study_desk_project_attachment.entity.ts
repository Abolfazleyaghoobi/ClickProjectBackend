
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
import { StudyDeskConference } from "./study_desk_conference.entity";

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


    // ارتباط تصویر با پروژه
  @ManyToOne(
    () => StudyDeskConference,
    (project) => project.attachments,
    {
      onDelete: "CASCADE",
    },
  )
  @JoinColumn({ name: "conference_id" })
  conference!: StudyDeskConference;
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
