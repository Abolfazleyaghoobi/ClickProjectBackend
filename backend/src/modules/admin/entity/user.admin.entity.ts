import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToOne,
  ManyToOne,
  JoinColumn,
  Index,
  OneToMany,
} from "typeorm";
import { User } from "../../users/entities/users.entity";
import { Role } from "../../roles/entity/role.entity";
import { StudyDeskProjectReview } from "../../study_desk/entity/StudyDeskProjectReview.entity";
import { StudyDeskConfernceReview } from "../../study_desk/entity/StudyDeskConfernceReview.entity";

@Entity("UserMentors")
export class UserMentors {
  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;

  @Column({
    type: "varchar",
    length: 24,
    unique: true,
  })
  username!: string;

  @Column({
    type: "varchar",
    length: 11,
    unique: true,
  })
  phone!: string;

  @Column({
    type: "varchar",
    length: 255,
    select: false,
  })
  password!: string;

  @ManyToOne(() => Role, { nullable: true, onDelete: "SET NULL" })
  @JoinColumn({ name: "role_id" })
  role!: Role;

  @OneToOne(() => User, (user) => user.mentor, {
    nullable: false,
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "user_id" })
  user!: User;

  @OneToMany(() => StudyDeskProjectReview, (review) => review.mentor)
  reviews!: StudyDeskProjectReview[];

  @OneToMany(
    () => StudyDeskConfernceReview,
    (review) => review.mentor,
  )
  conferenceReviews!: StudyDeskConfernceReview[];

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

  @DeleteDateColumn({
    type: "datetime",
    name: "deleted_at",
    nullable: true,
  })
  deleted_at!: Date | null;
}

