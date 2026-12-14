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

import { StudyDeskProject } from "./study_desk_projects.entity";
import { UserMentors } from "../../admin/entity/user.admin.entity";
import { Admins } from "../../admin/entity/admin.entity";

export enum ProjectStatus {
  PENDING = "pending",
  UNDER_REVIEW = "under-review",
  NEEDS_REVISION = "needs-revision",
  APPROVED = "approved",
}

@Entity("study_desk_project_reviews")
@Check(
  "CHK_project_review_rating",
  "rating IS NULL OR (rating >= 1 AND rating <= 10)",
)
@Index(["project"])
export class StudyDeskProjectReview {
  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;

  // ارتباط با پروژه
  @ManyToOne(() => StudyDeskProject, (project) => project.reviews, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "project_id" })
  project!: StudyDeskProject;

  @Column({
    type: "varchar",
    length: 50,
    nullable: true,
  })
  nameAdmin!: string | null;

  // ارتباط با منتور ارزیاب
  @ManyToOne(() => UserMentors, (mentor) => mentor.reviews, {
    nullable: true,
    onDelete: "RESTRICT",
  })
  @JoinColumn({ name: "mentor_id" })
  mentor!: UserMentors | null;

  // ارتباط با ادمین ارزیاب
  @ManyToOne(() => Admins, (admin) => admin.projectReviews, {
    nullable: true,
    onDelete: "RESTRICT",
  })
  @JoinColumn({ name: "admin_id" })
  admin!: Admins | null;
  // نمره پروژه
  @Column({
    type: "tinyint",
    unsigned: true,
    nullable: true,
  })
  rating!: number | null;

  // وضعیت ارزیابی
  @Column({
    type: "enum",
    enum: ProjectStatus,
    default: ProjectStatus.PENDING,
  })
  status!: ProjectStatus;

  // توضیحات ادمین
  @Column({
    type: "text",
    nullable: true,
    name: "admin_message",
  })
  adminMessage!: string | null;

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
