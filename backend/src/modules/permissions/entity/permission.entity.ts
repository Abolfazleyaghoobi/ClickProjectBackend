import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { Role } from "../../roles/entity/role.entity";

@Entity("permissions")
export class Permission {
  @PrimaryGeneratedColumn({ type: "bigint", unsigned: true })
  id!: string;

  @Column({ type: "varchar", length: 100, unique: true })
  name!: string; // نام سیستمی دسترسی مثلاً create_course, support_chat

  @Column({ type: "varchar", length: 100, unique: true })
  farsiName!: string; // نام سیستمی دسترسی مثلاً create_course, support_chat

  @ManyToMany(() => Role, (role) => role.permissions, { onDelete: "CASCADE" })
  @JoinTable({
    name: "role_permissions",
    joinColumn: { name: "permission_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "role_id", referencedColumnName: "id" },
  })
  roles!: Role[];

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt!: Date;
}
