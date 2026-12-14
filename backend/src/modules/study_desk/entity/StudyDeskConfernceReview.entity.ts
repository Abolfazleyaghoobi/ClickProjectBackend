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
import { StudyDeskConference } from "./study_desk_conference.entity";
import { UserMentors } from "../../admin/entity/user.admin.entity";
import { Admins } from "../../admin/entity/admin.entity";

export enum ProjectStatus {
  PENDING = "pending",
  UNDER_REVIEW = "under-review",
  NEEDS_REVISION = "needs-revision",
  APPROVED = "approved",
}

@Entity("study_desk_conferenc_reviews")
@Check(
  "CHK_conferenc_review_rating",
  "rating IS NULL OR (rating >= 1 AND rating <= 10)",
)
@Index(["Conference"])
export class StudyDeskConfernceReview {
  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;

  // ارتباط با پروژه
  @ManyToOne(() => StudyDeskConference, (project) => project.reviews, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "confernce_id" })
  Conference!: StudyDeskConference;

  @Column({
    type: "varchar",
    length: 50,
    nullable: true,
  })
  nameAdmin!: string | null;

  // ارتباط با منتور ارزیاب
 @ManyToOne(
  () => UserMentors,
  (mentor) => mentor.conferenceReviews,
  {
    nullable: true,
    onDelete: "RESTRICT",
  },
)
@JoinColumn({ name: "mentor_id" })
mentor!: UserMentors | null;

  // ارتباط با ادمین ارزیاب
@ManyToOne(
  () => Admins,
  (admin) => admin.conferenceReviews,
  {
    nullable: true,
    onDelete: "RESTRICT",
  },
)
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
