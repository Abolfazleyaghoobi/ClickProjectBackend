
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
  OneToOne,
  JoinColumn,
} from "typeorm";

import { SupportMessage } from "./support_messages.entity";
import { User } from "../../users/entities/users.entity";

@Entity("support_conversations")
@Index("idx_conversations_user_id", ["userId"], { unique: true })
@Index("idx_conversations_last_message_at", ["lastMessageAt"])
export class SupportConversation {
  @PrimaryGeneratedColumn("increment", { type: "bigint" })
  id!: string;

  @Column({
    name: "user_id",
    type: "bigint",
    unsigned: true,
    unique: true,
  })
  userId!: string;

  @OneToOne(() => User, (user) => user.message, {
    onDelete: "CASCADE",
  })
  @JoinColumn({
    name: "user_id",
    referencedColumnName: "id",
    foreignKeyConstraintName: "FK_support_conversations_userId",
  })
  user!: User;

  @Column({
    name: "last_message_id",
    type: "bigint",
    nullable: true,
  })
  lastMessageId!: string | null;

  @Column({
    name: "last_message_at",
    type: "datetime",
    nullable: true,
  })
  lastMessageAt!: Date | null;

  @Column({
    name: "user_last_read_at",
    type: "datetime",
    nullable: true,
  })
  userLastReadAt!: Date | null;

  @Column({
    name: "support_last_read_at",
    type: "datetime",
    nullable: true,
  })
  supportLastReadAt!: Date | null;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt!: Date;

  @OneToMany(
    () => SupportMessage,
    (message) => message.conversation,
  )
  messages!: SupportMessage[];
}
