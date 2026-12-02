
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

  // ارتباط با کاربر و Step از طریق StudyDeskUser
  @ManyToOne(
    () => StudyDeskUser,
    (studyDeskUser) => studyDeskUser.conferences,
    {
      onDelete: "CASCADE",
    },
  )
  @JoinColumn({ name: "study_desk_user_id" })
  studyDeskUser!: StudyDeskUser;

  // مسیر فایل صوتی آپلود شده
  @Column({
    type: "varchar",
    length: 500,
  })
  url!: string;

  // امتیاز کنفرانس از 1 تا 10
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
