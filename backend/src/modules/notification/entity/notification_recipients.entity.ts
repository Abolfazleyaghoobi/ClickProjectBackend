import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
  Index,
} from 'typeorm';
import { User } from '../../users/entities/users.entity';
import { Notification } from './notifications.entity';

@Entity('notification_recipients')
@Unique('UQ_notification_user', ['notification_id', 'user_id'])
@Index(['user_id', 'is_read'])
@Index(['notification_id', 'is_read'])
export class NotificationRecipient {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'int' })
  notification_id!: number;

  @ManyToOne(() => Notification, (notification) => notification.recipients, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'notification_id' })
  notification!: Notification;

@Column({
  type: 'bigint',
  unsigned: true,
})
user_id!: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @Column({
    type: 'boolean',
    default: false,
  })
  is_read!: boolean;

  @Column({
    type: 'timestamp',
    nullable: true,
    default: null,
  })
  read_at!: Date | null;

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;
}