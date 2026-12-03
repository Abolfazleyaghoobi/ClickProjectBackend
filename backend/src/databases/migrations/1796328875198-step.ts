import { MigrationInterface, QueryRunner } from "typeorm";

export class Step1796328875198 implements MigrationInterface {
  name = "Step1796328875198";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
  ALTER TABLE study_desk_project_reviews
  CHANGE admin_id nameAdmin VARCHAR(50) NULL DEFAULT NULL
`);
    await queryRunner.query(
      `ALTER TABLE \`support_conversations\` CHANGE \`last_message_id\` \`last_message_id\` bigint NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`support_conversations\` CHANGE \`last_message_at\` \`last_message_at\` datetime NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`support_conversations\` CHANGE \`user_last_read_at\` \`user_last_read_at\` datetime NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`support_conversations\` CHANGE \`support_last_read_at\` \`support_last_read_at\` datetime NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_profiles\` CHANGE \`display_name\` \`display_name\` varchar(60) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_profiles\` CHANGE \`bio\` \`bio\` text NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_profiles\` CHANGE \`github_url\` \`github_url\` text NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_profiles\` CHANGE \`portolio_url\` \`portolio_url\` text NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_profiles\` CHANGE \`avatar_url\` \`avatar_url\` varchar(150) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_profiles\` CHANGE \`banner_url\` \`banner_url\` varchar(150) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_tokens\` CHANGE \`label\` \`label\` varchar(100) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_tokens\` CHANGE \`last_used_at\` \`last_used_at\` datetime NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_tokens\` CHANGE \`revoked_at\` \`revoked_at\` datetime NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_tokens\` CHANGE \`expires_at\` \`expires_at\` datetime NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`certificate_types\` CHANGE \`color\` \`color\` varchar(50) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_certificates\` CHANGE \`source_ref_id\` \`source_ref_id\` bigint UNSIGNED NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`projects\` CHANGE \`description\` \`description\` text NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`projects\` CHANGE \`project_url\` \`project_url\` varchar(255) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`phone_verification_codes\` CHANGE \`consumed_at\` \`consumed_at\` datetime NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`paths\` CHANGE \`image_ulr\` \`image_ulr\` varchar(150) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`paths\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`PathList_course\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`courses\` DROP FOREIGN KEY \`FK_a9eed82d32f39cfdcb3586f294a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`courses\` CHANGE \`image_ulr\` \`image_ulr\` varchar(150) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`courses\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`courses\` CHANGE \`studyDeskUserId\` \`studyDeskUserId\` bigint UNSIGNED NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Link\` DROP FOREIGN KEY \`FK_db50956218daec781de3af534b0\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`Link\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Link\` CHANGE \`stepId\` \`stepId\` int NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Image\` DROP FOREIGN KEY \`FK_41835c051a710d4d1a3a4f91a6a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`Image\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Image\` CHANGE \`stepId\` \`stepId\` int NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Research\` DROP FOREIGN KEY \`FK_f11909f94fad8e3bef619da7b9d\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`Research\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Research\` CHANGE \`stepId\` \`stepId\` int NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`conference\` DROP FOREIGN KEY \`FK_431d91053bf94bd190eb24f1da8\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`conference\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`conference\` CHANGE \`stepId\` \`stepId\` int NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`steps\` DROP FOREIGN KEY \`FK_4d3cc5f211c3ff8b26a47f362fc\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`steps\` CHANGE \`project_description\` \`project_description\` varchar(150) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`steps\` CHANGE \`rules_description\` \`rules_description\` varchar(150) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`steps\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`steps\` CHANGE \`courseId\` \`courseId\` int NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_attachments\` DROP FOREIGN KEY \`FK_d5dbb44d9272aa805f471d002b1\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_attachments\` CHANGE \`project_id\` \`project_id\` bigint UNSIGNED NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` DROP FOREIGN KEY \`FK_4e7c7e8ebfb7e64f198d81d435f\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` DROP COLUMN \`nameAdmin\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` ADD \`nameAdmin\` varchar(50) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` CHANGE \`rating\` \`rating\` tinyint UNSIGNED NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` CHANGE \`admin_message\` \`admin_message\` text NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` CHANGE \`project_id\` \`project_id\` bigint UNSIGNED NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_projects\` DROP FOREIGN KEY \`FK_0b9aae95872b40347e72824abda\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_projects\` CHANGE \`study_desk_user_id\` \`study_desk_user_id\` bigint UNSIGNED NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_conferences\` DROP FOREIGN KEY \`FK_ffda21cc8573edc5ce7388a88cd\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_conferences\` CHANGE \`rating\` \`rating\` tinyint UNSIGNED NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_conferences\` CHANGE \`admin_message\` \`admin_message\` text NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_conferences\` CHANGE \`study_desk_user_id\` \`study_desk_user_id\` bigint UNSIGNED NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` DROP FOREIGN KEY \`FK_77437fada1ea1f0395755e675a8\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` DROP FOREIGN KEY \`FK_68a52dd54635525686973eb2f41\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` CHANGE \`stepsId\` \`stepsId\` int NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` CHANGE \`userId\` \`userId\` bigint UNSIGNED NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`users\` CHANGE \`phone_verified_at\` \`phone_verified_at\` datetime NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`users\` CHANGE \`last_active_at\` \`last_active_at\` datetime NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`users\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`courses\` ADD CONSTRAINT \`FK_a9eed82d32f39cfdcb3586f294a\` FOREIGN KEY (\`studyDeskUserId\`) REFERENCES \`study_desk_users\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Link\` ADD CONSTRAINT \`FK_db50956218daec781de3af534b0\` FOREIGN KEY (\`stepId\`) REFERENCES \`steps\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Image\` ADD CONSTRAINT \`FK_41835c051a710d4d1a3a4f91a6a\` FOREIGN KEY (\`stepId\`) REFERENCES \`steps\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Research\` ADD CONSTRAINT \`FK_f11909f94fad8e3bef619da7b9d\` FOREIGN KEY (\`stepId\`) REFERENCES \`steps\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`conference\` ADD CONSTRAINT \`FK_431d91053bf94bd190eb24f1da8\` FOREIGN KEY (\`stepId\`) REFERENCES \`steps\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`steps\` ADD CONSTRAINT \`FK_4d3cc5f211c3ff8b26a47f362fc\` FOREIGN KEY (\`courseId\`) REFERENCES \`courses\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_attachments\` ADD CONSTRAINT \`FK_d5dbb44d9272aa805f471d002b1\` FOREIGN KEY (\`project_id\`) REFERENCES \`study_desk_projects\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` ADD CONSTRAINT \`FK_4e7c7e8ebfb7e64f198d81d435f\` FOREIGN KEY (\`project_id\`) REFERENCES \`study_desk_projects\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_projects\` ADD CONSTRAINT \`FK_0b9aae95872b40347e72824abda\` FOREIGN KEY (\`study_desk_user_id\`) REFERENCES \`study_desk_users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_conferences\` ADD CONSTRAINT \`FK_ffda21cc8573edc5ce7388a88cd\` FOREIGN KEY (\`study_desk_user_id\`) REFERENCES \`study_desk_users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` ADD CONSTRAINT \`FK_77437fada1ea1f0395755e675a8\` FOREIGN KEY (\`stepsId\`) REFERENCES \`steps\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` ADD CONSTRAINT \`FK_68a52dd54635525686973eb2f41\` FOREIGN KEY (\`userId\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` DROP FOREIGN KEY \`FK_68a52dd54635525686973eb2f41\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` DROP FOREIGN KEY \`FK_77437fada1ea1f0395755e675a8\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_conferences\` DROP FOREIGN KEY \`FK_ffda21cc8573edc5ce7388a88cd\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_projects\` DROP FOREIGN KEY \`FK_0b9aae95872b40347e72824abda\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` DROP FOREIGN KEY \`FK_4e7c7e8ebfb7e64f198d81d435f\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_attachments\` DROP FOREIGN KEY \`FK_d5dbb44d9272aa805f471d002b1\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`steps\` DROP FOREIGN KEY \`FK_4d3cc5f211c3ff8b26a47f362fc\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`conference\` DROP FOREIGN KEY \`FK_431d91053bf94bd190eb24f1da8\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`Research\` DROP FOREIGN KEY \`FK_f11909f94fad8e3bef619da7b9d\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`Image\` DROP FOREIGN KEY \`FK_41835c051a710d4d1a3a4f91a6a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`Link\` DROP FOREIGN KEY \`FK_db50956218daec781de3af534b0\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`courses\` DROP FOREIGN KEY \`FK_a9eed82d32f39cfdcb3586f294a\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`admins\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`users\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`users\` CHANGE \`last_active_at\` \`last_active_at\` datetime NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`users\` CHANGE \`phone_verified_at\` \`phone_verified_at\` datetime NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` CHANGE \`userId\` \`userId\` bigint UNSIGNED NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` CHANGE \`stepsId\` \`stepsId\` int NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` ADD CONSTRAINT \`FK_68a52dd54635525686973eb2f41\` FOREIGN KEY (\`userId\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_users\` ADD CONSTRAINT \`FK_77437fada1ea1f0395755e675a8\` FOREIGN KEY (\`stepsId\`) REFERENCES \`steps\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_conferences\` CHANGE \`study_desk_user_id\` \`study_desk_user_id\` bigint UNSIGNED NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_conferences\` CHANGE \`admin_message\` \`admin_message\` text NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_conferences\` CHANGE \`rating\` \`rating\` tinyint UNSIGNED NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_conferences\` ADD CONSTRAINT \`FK_ffda21cc8573edc5ce7388a88cd\` FOREIGN KEY (\`study_desk_user_id\`) REFERENCES \`study_desk_users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_projects\` CHANGE \`study_desk_user_id\` \`study_desk_user_id\` bigint UNSIGNED NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_projects\` ADD CONSTRAINT \`FK_0b9aae95872b40347e72824abda\` FOREIGN KEY (\`study_desk_user_id\`) REFERENCES \`study_desk_users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` CHANGE \`project_id\` \`project_id\` bigint UNSIGNED NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` CHANGE \`admin_message\` \`admin_message\` text NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` CHANGE \`rating\` \`rating\` tinyint UNSIGNED NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` DROP COLUMN \`nameAdmin\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` ADD \`nameAdmin\` bigint UNSIGNED NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` ADD CONSTRAINT \`FK_4e7c7e8ebfb7e64f198d81d435f\` FOREIGN KEY (\`project_id\`) REFERENCES \`study_desk_projects\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_attachments\` CHANGE \`project_id\` \`project_id\` bigint UNSIGNED NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_attachments\` ADD CONSTRAINT \`FK_d5dbb44d9272aa805f471d002b1\` FOREIGN KEY (\`project_id\`) REFERENCES \`study_desk_projects\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`steps\` CHANGE \`courseId\` \`courseId\` int NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`steps\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`steps\` CHANGE \`rules_description\` \`rules_description\` varchar(150) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`steps\` CHANGE \`project_description\` \`project_description\` varchar(150) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`steps\` ADD CONSTRAINT \`FK_4d3cc5f211c3ff8b26a47f362fc\` FOREIGN KEY (\`courseId\`) REFERENCES \`courses\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`conference\` CHANGE \`stepId\` \`stepId\` int NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`conference\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`conference\` ADD CONSTRAINT \`FK_431d91053bf94bd190eb24f1da8\` FOREIGN KEY (\`stepId\`) REFERENCES \`steps\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Research\` CHANGE \`stepId\` \`stepId\` int NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Research\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Research\` ADD CONSTRAINT \`FK_f11909f94fad8e3bef619da7b9d\` FOREIGN KEY (\`stepId\`) REFERENCES \`steps\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Image\` CHANGE \`stepId\` \`stepId\` int NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Image\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Image\` ADD CONSTRAINT \`FK_41835c051a710d4d1a3a4f91a6a\` FOREIGN KEY (\`stepId\`) REFERENCES \`steps\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Link\` CHANGE \`stepId\` \`stepId\` int NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Link\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`Link\` ADD CONSTRAINT \`FK_db50956218daec781de3af534b0\` FOREIGN KEY (\`stepId\`) REFERENCES \`steps\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`courses\` CHANGE \`studyDeskUserId\` \`studyDeskUserId\` bigint UNSIGNED NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`courses\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`courses\` CHANGE \`image_ulr\` \`image_ulr\` varchar(150) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`courses\` ADD CONSTRAINT \`FK_a9eed82d32f39cfdcb3586f294a\` FOREIGN KEY (\`studyDeskUserId\`) REFERENCES \`study_desk_users\`(\`id\`) ON DELETE SET NULL ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE \`PathList_course\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`paths\` CHANGE \`deleted_at\` \`deleted_at\` datetime(6) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`paths\` CHANGE \`image_ulr\` \`image_ulr\` varchar(150) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`phone_verification_codes\` CHANGE \`consumed_at\` \`consumed_at\` datetime NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`projects\` CHANGE \`project_url\` \`project_url\` varchar(255) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`projects\` CHANGE \`description\` \`description\` text NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_certificates\` CHANGE \`source_ref_id\` \`source_ref_id\` bigint UNSIGNED NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`certificate_types\` CHANGE \`color\` \`color\` varchar(50) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_tokens\` CHANGE \`expires_at\` \`expires_at\` datetime NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_tokens\` CHANGE \`revoked_at\` \`revoked_at\` datetime NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_tokens\` CHANGE \`last_used_at\` \`last_used_at\` datetime NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_tokens\` CHANGE \`label\` \`label\` varchar(100) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_profiles\` CHANGE \`banner_url\` \`banner_url\` varchar(150) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_profiles\` CHANGE \`avatar_url\` \`avatar_url\` varchar(150) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_profiles\` CHANGE \`portolio_url\` \`portolio_url\` text NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_profiles\` CHANGE \`github_url\` \`github_url\` text NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_profiles\` CHANGE \`bio\` \`bio\` text NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`user_profiles\` CHANGE \`display_name\` \`display_name\` varchar(60) NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`support_conversations\` CHANGE \`support_last_read_at\` \`support_last_read_at\` datetime NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`support_conversations\` CHANGE \`user_last_read_at\` \`user_last_read_at\` datetime NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`support_conversations\` CHANGE \`last_message_at\` \`last_message_at\` datetime NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`support_conversations\` CHANGE \`last_message_id\` \`last_message_id\` bigint NULL DEFAULT 'NULL'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`study_desk_project_reviews\` CHANGE \`nameAdmin\` \`admin_id\` bigint UNSIGNED NULL DEFAULT 'NULL'`,
    );
  }
}
