import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { AudienceType, NotificationContentBlock } from '../notifications.dto';
import { User } from '../../users/entities/users.entity';
import { NotificationRecipient } from './notification_recipients.entity';
import { Admins } from '../../admin/entity/admin.entity';


@Entity('notifications')
@Index(['created_at'])
@Index(['deleted_at'])
export class Notification {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: 'varchar',
    length: 150,
    default: 'پشتیبانی کلیک',
  })
  sender_name!: string;

  @Column({
    type: 'varchar',
    length: 255,
  })
  title!: string;

  @Column({
    type: 'json',
  })
  content!: NotificationContentBlock[];

  @Column({
    type: "enum",
    enum: AudienceType,
    default: AudienceType.ALL,
  })
  audience_type!: AudienceType;

@Column({
  type: 'bigint',
  unsigned: true,
  nullable: true,
})
created_by!: string|null;

  @ManyToOne(() => Admins, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'created_by' })
  creator!: Admins;

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deleted_at!: Date | null;

  @OneToMany(() => NotificationRecipient, (recipient) => recipient.notification)
  recipients!: NotificationRecipient[];
}