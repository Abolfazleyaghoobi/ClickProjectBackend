import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { Permission } from "../../permissions/entity/permission.entity";

@Entity("roles")
export class Role {
  @PrimaryGeneratedColumn({ type: "bigint", unsigned: true })
  id!: string;

  @Column({ type: "varchar", length: 100, unique: true })
  name!: string; // نام سیستمی رول مثلاً ADMIN, MENTOR, USER

  @Column({ type: "varchar", length: 150, nullable: true })
  color!: string; // عنوان نمایشی فارسی رول مثلاً مدیریت کل، منتور

  @ManyToMany(() => Permission, (permission) => permission.roles, {
    cascade: true,
    onDelete: "CASCADE",
  })
  @JoinTable({
    name: "role_permissions",
    joinColumn: { name: "role_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "permission_id", referencedColumnName: "id" },
  })
  permissions!: Permission[];

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt!: Date;
}


