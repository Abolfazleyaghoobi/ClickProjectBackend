import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  Index,
  OneToMany,
  OneToOne,
} from "typeorm";

import { UserProfile } from "./userProfile.entity";
import { UserToken } from "./accountToken.entity";
import { UserCertificate } from "./userCertificate.entity";
import { Project } from "./userProject.entity";
import { PhoneVerificationCode } from "./PhoneVerificationCode.entity";
import { StudyDeskUser } from "../../study_desk/entity/study_desk_user.entity";
import { SupportConversation } from "../../support/entity/support_conversations.entity";
import { UserMentors } from "../../admin/entity/user.admin.entity";
import { Transaction } from "../../transaction/entity/payment.entity";
import { UserBan } from "../../bans/entity/user_ban.entity";

export enum AdminRole {
  MENTOR_MANAGER = "mentor_manager",
  SENIOR_MENTOR = "senior_mentor",
  FIRST_CLASS_MENTOR = "first_class_mentor",
  SECOND_CLASS_MENTOR = "second_class_mentor",
  THIRD_CLASS_MENTOR = "third_class_mentor",
  TRAINEE_MENTOR = "trainee_mentor",
  USER = "user",
}

export enum UserStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  BANNED = "banned",
}

@Entity("users")
@Index("UQ_users_phone", ["phone"], {
  unique: true,
})
export class User {
  @PrimaryGeneratedColumn({
    type: "bigint",
    unsigned: true,
  })
  id!: string;

  @Column({
    type: "varchar",
    length: 24,
  })
  username!: string;

  @Column({
    type: "varchar",
    length: 11,
  })
  phone!: string;

  @Column({
    type: "varchar",
    length: 255,
    select: false,
  })
  password_hash!: string;

  @Column({
    type: "enum",
    enum: AdminRole,
    default: AdminRole.USER,
  })
  role!: AdminRole;

  @Column({
    type: "enum",
    enum: UserStatus,
    default: UserStatus.ACTIVE,
  })
  status!: UserStatus;

  @Column({ type: "int", unsigned: true, default: 0 })
  level!: number;

  @Column({ type: "boolean", unsigned: true, default: false })
  changeNumber!: boolean;



  @Column({ type: "int", unsigned: true, default: 0 })
  step_balance_green!: number;

  @Column({ type: "int", unsigned: true, default: 0 })
  step_balance_purple!: number;

  @OneToOne(() => UserProfile, (profile) => profile.user)
  profile!: UserProfile;

  // رابطه یک به یک با کانورسیشن پشتیبانی
  @OneToOne(() => SupportConversation, (conversation) => conversation.user)
  message!: SupportConversation;

  @OneToOne(() => UserToken, (token) => token.user)
  AccountToken!: UserToken;

  @OneToMany(() => Project, (project) => project.user)
  projects!: Project[];

  @OneToMany(() => UserCertificate, (userCertificate) => userCertificate.user)
  certificates!: UserCertificate[];

  @OneToMany(() => PhoneVerificationCode, (otp) => otp.user)
  phone_verification_codes!: PhoneVerificationCode[];

  @OneToMany(() => StudyDeskUser, (studyDeskUser) => studyDeskUser.user)
  study_desk_users!: StudyDeskUser[];

  @OneToOne(() => UserMentors, (mentor) => mentor.user)
  mentor!: UserMentors;

  @OneToOne(() => UserBan, (ban) => ban.user)
  ban!: UserBan;
  @OneToMany(() => Transaction, (transaction) => transaction.user)
  transactions!: Transaction[];
  @Column({
    type: "datetime",
    nullable: true,
  })
  phone_verified_at!: Date | null;

  @Column({
    type: "datetime",
    nullable: true,
  })
  last_active_at!: Date | null;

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
